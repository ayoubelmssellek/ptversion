import { createHash } from "crypto";

export type MetaCapiEventInput = {
  eventName?: string;
  email?: string;
  phone?: string;
  orderValue?: number;
  currency?: string;
  orderId?: string;
  eventId?: string;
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

/** Never send IPTV brand domains/paths to Meta. */
function containsIptv(value: string): boolean {
  return /iptv/i.test(value);
}

/**
 * Neutral URL Meta sees (payment shell — no IPTV in the hostname).
 * Override with META_EVENT_SOURCE_URL if needed.
 */
export function metaSafeEventSourceUrl(candidate?: string): string {
  const fromEnv = process.env.META_EVENT_SOURCE_URL?.trim();
  if (fromEnv && !containsIptv(fromEnv)) return fromEnv;

  if (candidate?.trim() && !containsIptv(candidate)) return candidate.trim();

  const handoff = process.env.NEXT_PUBLIC_PAY_HANDOFF_ORIGIN?.replace(/\/$/, "").trim();
  if (handoff && !containsIptv(handoff)) return `${handoff}/success`;

  return "https://www.mindandhearthub.shop/success";
}

/**
 * Send a Conversions API event to Meta (server → Graph API).
 * No browser pixel — hashes PII before the request leaves your server.
 * Never includes IPTV domains or product names.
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

  const eventSourceUrl = metaSafeEventSourceUrl(input.eventSourceUrl);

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

  const url = `https://graph.facebook.com/v19.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const body = (await res.json().catch(() => null)) as
      | {
          events_received?: number;
          fbtrace_id?: string;
          error?: { message?: string; type?: string; code?: number };
        }
      | null;

    if (!res.ok || body?.error) {
      const message =
        body?.error?.message || `Meta CAPI HTTP ${res.status}`;
      console.error("[meta-capi]", message, body);
      return { ok: false, error: message, status: res.status, body };
    }

    return {
      ok: true,
      eventsReceived: body?.events_received,
      fbtraceId: body?.fbtrace_id,
      body,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Meta CAPI request failed";
    console.error("[meta-capi]", message);
    return { ok: false, error: message };
  }
}

export function isMetaCapiConfigured(): boolean {
  return isConfigured();
}
