/** Payment hop + success live on the shop / payment shell domain (not IPTV). */
export const PAY_HANDOFF_ORIGIN =
  process.env.NEXT_PUBLIC_PAY_HANDOFF_ORIGIN?.replace(/\/$/, "") ||
  "https://www.mindandhearthub.shop";

export const PAY_HANDOFF_LANG = "pt" as const;
export const PAY_HANDOFF_PRICES_PATH = "/precos";

export type PayHandoffMeta = {
  orderId?: string;
  plan?: string;
  connections?: string | number;
  email?: string;
  name?: string;
};

/**
 * How we know the site after Stripe:
 * 1) IPTV opens the SHELL with lang/prices/order in the query (briefly).
 * 2) Shell saves that into sessionStorage on its own origin, then strips the query.
 * 3) Stripe opens. After pay, Stripe returns only to the SHELL /success (not IPTV).
 * 4) /success reads sessionStorage → correct language + receipt (same browser tab).
 *
 * Stripe never gets the IPTV URL as return_url / referrer.
 */
export function payHandoffUrl(paymentUrl: string, meta?: PayHandoffMeta): string {
  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");

  const q = new URLSearchParams();
  q.set("to", paymentUrl);
  q.set("lang", PAY_HANDOFF_LANG);
  if (origin) q.set("prices", `${origin}${PAY_HANDOFF_PRICES_PATH}`);
  if (meta?.orderId) q.set("order", meta.orderId);
  if (meta?.plan) q.set("plan", meta.plan);
  if (meta?.connections != null) q.set("connections", String(meta.connections));
  if (meta?.email) q.set("email", meta.email);
  if (meta?.name) q.set("name", meta.name);
  return `${PAY_HANDOFF_ORIGIN}/return?${q.toString()}`;
}

export function successHandoffUrl(query: URLSearchParams): string {
  const q = new URLSearchParams(query);
  q.set("lang", PAY_HANDOFF_LANG);
  return `${PAY_HANDOFF_ORIGIN}/success?${q.toString()}`;
}

/** Server-side: Stripe/PayControl may only return to the payment shell. */
export function shellSuccessReturnUrl(): string {
  return `${PAY_HANDOFF_ORIGIN}/success?paid=1`;
}
