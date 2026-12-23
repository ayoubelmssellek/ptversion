/**
 * Buyer browser context captured at checkout and consumed by the paid webhook,
 * which has no browser of its own. Stored in Upstash Redis (Vercel Marketplace) over REST.
 */

export type OrderContext = {
  ip?: string;
  ua?: string;
  fbc?: string;
  fbp?: string;
  /** Page the checkout was started from (validated against the event_source_url allowlist). */
  path?: string;
};

const TTL_SECONDS = 24 * 60 * 60;
const KEY_PREFIX = "order-ctx:";

let warnedMissingConfig = false;

function redisConfig(): { url: string; token: string } | null {
  const url = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "")
    .trim()
    .replace(/\/$/, "");
  const token = (process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  if (url && token) return { url, token };
  if (!warnedMissingConfig) {
    warnedMissingConfig = true;
    console.warn("[order-context] KV_REST_API_URL / KV_REST_API_TOKEN not set — order context disabled");
  }
  return null;
}

/** Checkout awaits the save before PayControl, so Redis may never hold the buyer up longer than this. */
const REDIS_TIMEOUT_MS = 800;

/**
 * Throws on network error, timeout, any non-200 status, or a 200 whose body carries `error`
 * (Upstash reports command errors that way). Callers must catch.
 */
async function redisCommand(
  config: { url: string; token: string },
  command: (string | number)[],
): Promise<unknown> {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(REDIS_TIMEOUT_MS),
  });
  const body = (await res.json().catch(() => null)) as { result?: unknown; error?: unknown } | null;
  if (res.status !== 200) {
    throw new Error(`HTTP ${res.status}${body?.error ? `: ${String(body.error)}` : ""}`);
  }
  if (!body || body.error != null) {
    throw new Error(body ? `error body: ${String(body.error)}` : "unreadable body");
  }
  return body.result ?? null;
}

function failureReason(err: unknown): string {
  if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
    return `timeout after ${REDIS_TIMEOUT_MS}ms`;
  }
  return err instanceof Error ? err.message : String(err);
}

/** Never throws; false means the Purchase will go out without buyer context. */
export async function saveOrderContext(orderId: string, context: OrderContext): Promise<boolean> {
  try {
    const config = redisConfig();
    if (!config || !orderId) return false;

    const clean = Object.fromEntries(
      Object.entries(context).filter(([, v]) => typeof v === "string" && v.trim()),
    ) as OrderContext;
    if (!Object.keys(clean).length) return false;

    const result = await redisCommand(config, [
      "SET",
      `${KEY_PREFIX}${orderId}`,
      JSON.stringify(clean),
      "EX",
      TTL_SECONDS,
    ]);
    if (result !== "OK") throw new Error(`unexpected SET result: ${String(result)}`);
    return true;
  } catch (err) {
    console.error("order-context save failed", { orderId, reason: failureReason(err) });
    return false;
  }
}

/**
 * Read only — PayControl retries webhooks, and every delivery needs the same context.
 * The key expires through the TTL set on save.
 */
export async function peekOrderContext(orderId: string): Promise<OrderContext | null> {
  try {
    const config = redisConfig();
    if (!config || !orderId) return null;

    const raw = await redisCommand(config, ["GET", `${KEY_PREFIX}${orderId}`]);
    if (raw == null) return null;
    if (typeof raw !== "string") throw new Error(`unexpected GET result type: ${typeof raw}`);
    const parsed = JSON.parse(raw) as OrderContext;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (err) {
    console.error("order-context read failed", { orderId, reason: failureReason(err) });
    return null;
  }
}
