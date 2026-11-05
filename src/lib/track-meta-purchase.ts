/**
 * Client helper — call from success / thank-you after a completed purchase.
 * Hits your Next.js API; the server hashes PII and posts to Meta CAPI.
 *
 * Usage:
 *   import { trackMetaPurchase } from "@/lib/track-meta-purchase";
 *   await trackMetaPurchase({ email, orderValue: 70, orderId, eventSourceUrl: window.location.href });
 */

export type TrackMetaPurchaseInput = {
  eventName?: string;
  email?: string;
  phone?: string;
  orderValue?: number;
  currency?: string;
  orderId?: string;
  /** Stable id for deduping with other channels (defaults to purchase_<orderId>). */
  eventId?: string;
  eventSourceUrl?: string;
};

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match?.[1] ? decodeURIComponent(match[1]) : undefined;
}

export async function trackMetaPurchase(input: TrackMetaPurchaseInput): Promise<{
  ok: boolean;
  error?: string;
}> {
  try {
    const res = await fetch("/api/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName: input.eventName || "Purchase",
        email: input.email,
        phone: input.phone,
        orderValue: input.orderValue,
        currency: input.currency || "EUR",
        orderId: input.orderId,
        eventId: input.eventId,
        // Never default to window.location (IPTV domains). Server picks a neutral URL.
        eventSourceUrl: input.eventSourceUrl,

        // Optional match quality — only present if a Meta cookie already exists (e.g. from ads).
        fbp: readCookie("_fbp"),
        fbc: readCookie("_fbc"),
        clientUserAgent: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "trackMetaPurchase failed" };
  }
}
