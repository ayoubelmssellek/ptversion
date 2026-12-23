import { createHash } from "crypto";

export type MetaCapiEventInput = {
  eventName?: string;
  email?: string;
  phone?: string;
  orderValue?: number;
  currency?: string;
  orderId?: string;
  eventId?: string;
  /** Path or URL; only META_EVENT_SOURCE_PATHS are accepted, anything else becomes /precos. */
  eventSourceUrl?: string;
  /** Meta `_fbp` cookie (optional, improves match). */
  fbp?: string;
  /** Meta `_fbc` cookie / fbclid click id (optional). */
  fbc?: string;
  clientIpAddress?: string;
  clientUserAgent?: string;
  /** Events Manager → Test events code (e.g. TEST27915). Only for testing. */
  testEventCode?: string;
};

export type MetaCapiSendResult =
  | { ok: true; eventsReceived?: number; fbtraceId?: string; body: unknown }
  | { ok: false; error: string; status?: number; body?: unknown };

function sha256Normalize(value: string): string {
  const normalized = value.trim().toLowerCase();
  return createHash("sha256").update(normalized).digest("hex");
}

function isConfigured(): boolean {
  return Boolean(process.env.META_PIXEL_ID?.trim() && process.env.META_ACCESS_TOKEN?.trim());
}

const DEFAULT_EVENT_SOURCE_ORIGIN = "https://www.portugaliptvpro.shop";

const warnedInvalidOrigin = new Set<string>();

/** Bare https origin, or null. http:// is upgraded; paths, queries, credentials and ports are refused. */
function toHttpsOrigin(raw: string | undefined): string | null {
  const value = String(raw || "").trim().replace(/\/+$/, "");
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value.replace(/^http:\/\//i, "https://"));
  } catch {
    return null;
  }
  if (
    url.protocol !== "https:" ||
    !url.hostname.includes(".") ||
    url.port ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    return null;
  }
  return url.origin;
}

/** META_EVENT_SOURCE_ORIGIN, then NEXT_PUBLIC_SITE_URL, then the PT default. */
function metaEventSourceOrigin(): string {
  for (const key of ["META_EVENT_SOURCE_ORIGIN", "NEXT_PUBLIC_SITE_URL"] as const) {
    const raw = process.env[key];
    if (!raw?.trim()) continue;
    const origin = toHttpsOrigin(raw);
    if (origin) return origin;
    if (!warnedInvalidOrigin.has(key)) {
      warnedInvalidOrigin.add(key);
      console.warn(`[meta-capi] ${key} is not a valid https origin — ignored`, { value: raw });
    }
  }
  return DEFAULT_EVENT_SOURCE_ORIGIN;
}

/** The only pages that load the pixel — and so the only pages Meta may see as event_source_url. */
export const META_EVENT_SOURCE_PATHS = [
  "/precos",
  "/checkout",
  "/pack-trimestral",
  "/pack-basico",
  "/pack-premium",
  "/pack-familia",
] as const;

/** Allowlisted pathname, or undefined. Accepts a bare path or a full URL on any origin. */
export function metaEventSourcePath(candidate?: string | null): string | undefined {
  const raw = String(candidate || "").trim();
  if (!raw) return undefined;
  let path: string;
  try {
    path = new URL(raw, DEFAULT_EVENT_SOURCE_ORIGIN).pathname;
  } catch {
    return undefined;
  }
  path = path.replace(/\/+$/, "");
  return (META_EVENT_SOURCE_PATHS as readonly string[]).includes(path) ? path : undefined;
}

/** event_source_url is always this site's origin plus a money page; anything off the allowlist becomes /precos. */
export function metaEventSourceUrl(candidate?: string | null): string {
  return `${metaEventSourceOrigin()}${metaEventSourcePath(candidate) ?? "/precos"}`;
}

/**
 * Send a Conversions API event to Meta (server → Graph API).
 * Hashes PII before the request leaves the server. Never throws — check `ok` on the result.
 */
export async function sendMetaCapiEvent(input: MetaCapiEventInput): Promise<MetaCapiSendResult> {
  const pixelId = process.env.META_PIXEL_ID?.trim();
  const accessToken = process.env.META_ACCESS_TOKEN?.trim();

  if (!pixelId || !accessToken) {
    return { ok: false, error: "META_PIXEL_ID or META_ACCESS_TOKEN is not configured" };
  }

  const eventName = (input.eventName || "Purchase").trim() || "Purchase";
  const eventTime = Math.floor(Date.now() / 1000);
  const eventId =
    input.eventId?.trim() ||
    (input.orderId ? `${eventName.toLowerCase()}_${input.orderId}` : undefined);

  const userData: Record<string, string | string[]> = {};
  if (input.email?.includes("@")) {
    userData.em = [sha256Normalize(input.email)];
  }
  if (input.phone?.trim()) {
    // Digits only, then hash (Meta phone format).
    const digits = input.phone.replace(/\D/g, "");
    if (digits) userData.ph = [sha256Normalize(digits)];
  }
  if (input.fbp?.trim()) userData.fbp = input.fbp.trim();
  if (input.fbc?.trim()) userData.fbc = input.fbc.trim();
  if (input.clientIpAddress?.trim()) userData.client_ip_address = input.clientIpAddress.trim();
  if (input.clientUserAgent?.trim()) userData.client_user_agent = input.clientUserAgent.trim();

  const customData: Record<string, string | number> = {};
  if (typeof input.orderValue === "number" && Number.isFinite(input.orderValue)) {
    customData.value = Math.round(input.orderValue * 100) / 100;
    customData.currency = (input.currency || "EUR").toUpperCase();
  }
  if (input.orderId?.trim()) customData.order_id = input.orderId.trim();

  const eventSourceUrl = metaEventSourceUrl(input.eventSourceUrl);

  const testEventCode =
    input.testEventCode?.trim() || process.env.META_TEST_EVENT_CODE?.trim() || "";

  const payload = {
    data: [
      {
        event_name: eventName,
        event_time: eventTime,
        action_source: "website",
        ...(eventId ? { event_id: eventId } : {}),
        event_source_url: eventSourceUrl,
        user_data: userData,
        ...(Object.keys(customData).length ? { custom_data: customData } : {}),
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };

  const url = `https://graph.facebook.com/v23.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    let body: {
      events_received?: number;
      fbtrace_id?: string;
      error?: { message?: string; type?: string; code?: number };
    } | null = null;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      body = null;
    }

    if (!res.ok || body?.error) {
      const message = body?.error?.message || `Meta CAPI HTTP ${res.status}`;
      console.error("[meta-capi] failed", {
        eventName,
        eventId,
        status: res.status,
        body: body ?? text.slice(0, 500),
      });
      return { ok: false, error: message, status: res.status, body: body ?? text.slice(0, 500) };
    }

    return {
      ok: true,
      eventsReceived: body?.events_received,
      fbtraceId: body?.fbtrace_id,
      body,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Meta CAPI request failed";
    console.error("[meta-capi] request error", { eventName, eventId, error: message });
    return { ok: false, error: message };
  }
}

export function isMetaCapiConfigured(): boolean {
  return isConfigured();
}
