import { NextResponse } from "next/server";
import { sendMetaCapiEvent, type MetaCapiEventInput } from "@/lib/meta-capi";
import { clientIpFromRequest, userAgentFromRequest } from "@/lib/request-client";

type Body = MetaCapiEventInput;

/**
 * This route is public and unauthenticated. Purchase is deliberately excluded:
 * it is only sent from the signed PayControl webhook.
 */
const ALLOWED_EVENT_NAMES = new Set([
  "PageView",
  "ViewContent",
  "AddToCart",
  "InitiateCheckout",
  "Lead",
  "Contact",
]);

/**
 * POST /api/meta-capi
 * Server-side Meta Conversions API relay for browser-triggered events.
 *
 * Body example:
 * {
 *   "eventName": "InitiateCheckout",
 *   "email": "buyer@example.com",
 *   "orderValue": 70,
 *   "currency": "EUR",
 *   "orderId": "PT-12345",
 *   "eventSourceUrl": "/pack-basico"
 * }
 * eventSourceUrl is a pathname (or URL) checked against META_EVENT_SOURCE_PATHS; otherwise /precos.
 */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const eventName = String(body.eventName || "").trim();
  if (!ALLOWED_EVENT_NAMES.has(eventName)) {
    return NextResponse.json({ ok: false, error: "Event name not allowed" }, { status: 400 });
  }

  const orderValue =
    typeof body.orderValue === "number"
      ? body.orderValue
      : body.orderValue != null
        ? Number(body.orderValue)
        : undefined;

  if (orderValue != null && (!Number.isFinite(orderValue) || orderValue < 0)) {
    return NextResponse.json({ ok: false, error: "Invalid orderValue" }, { status: 400 });
  }

  const result = await sendMetaCapiEvent({
    eventName,
    email: body.email,
    phone: body.phone,
    orderValue,
    currency: body.currency || "EUR",
    orderId: body.orderId,
    eventId: body.eventId,
    eventSourceUrl: body.eventSourceUrl,
    fbp: body.fbp,
    fbc: body.fbc,
    clientIpAddress: body.clientIpAddress || clientIpFromRequest(request),
    clientUserAgent: body.clientUserAgent || userAgentFromRequest(request),
    testEventCode: body.testEventCode,
  });

  if (!result.ok) {
    const status = result.error.includes("not configured") ? 503 : 502;
    return NextResponse.json(
      { ok: false, error: result.error, meta: result.body ?? null },
      { status },
    );
  }

  return NextResponse.json({
    ok: true,
    eventsReceived: result.eventsReceived ?? null,
    fbtraceId: result.fbtraceId ?? null,
  });
}
