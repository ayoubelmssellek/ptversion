/** Country site code — PayControl hits PT only; PT forwards by order prefix. */
export type SiteMarket = "pt" | "es" | "fr" | "nl";

const MARKETS: SiteMarket[] = ["pt", "es", "fr", "nl"];

export function getSiteMarket(): SiteMarket {
  const raw = (process.env.SITE_MARKET || "pt").trim().toLowerCase();
  if (raw === "es" || raw === "fr" || raw === "nl" || raw === "pt") return raw;
  return "pt";
}

/** Prefix new order ids so the PT hub can route webhooks. */
export function makeOrderId(randomPart?: string): string {
  const market = getSiteMarket().toUpperCase();
  const rest =
    randomPart?.trim() ||
    `${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  if (/^(PT|ES|FR|NL)-/i.test(rest)) return rest;
  return `${market}-${rest}`;
}

/** Ensure an incoming/client order id carries this site's prefix. */
export function ensureOrderId(orderId: string): string {
  const cleaned = String(orderId || "").trim();
  if (!cleaned) return makeOrderId();
  if (/^(PT|ES|FR|NL)-/i.test(cleaned)) return cleaned;
  return `${getSiteMarket().toUpperCase()}-${cleaned}`;
}

export function marketFromOrderId(orderId: string | null | undefined): SiteMarket {
  const raw = String(orderId || "").trim();
  const m = raw.match(/^(PT|ES|FR|NL)-/i);
  if (!m) return "pt"; // legacy orders without prefix → PT hub
  return m[1].toLowerCase() as SiteMarket;
}

/** Hub (PT) forwards paid webhooks to sibling site origins. */
export function webhookForwardUrl(market: SiteMarket): string | null {
  if (market === getSiteMarket()) return null;
  const key = `PAYCONTROL_WEBHOOK_FORWARD_${market.toUpperCase()}`;
  const base = process.env[key]?.trim().replace(/\/$/, "") || "";
  if (!base.startsWith("https://")) return null;
  return `${base}/api/paycontrol/webhook`;
}

export function isKnownMarket(value: string): value is SiteMarket {
  return (MARKETS as string[]).includes(value);
}
