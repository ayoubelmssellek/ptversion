import { NextResponse } from "next/server";
import { sendMetaCapiEvent, type MetaCapiEventInput } from "@/lib/meta-capi";

type Body = MetaCapiEventInput;

function clientIp(request: Request): string | undefined {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || undefined;
  return request.headers.get("x-real-ip")?.trim() || undefined;
}

/**
 * POST /api/meta-capi
 * Server-side Meta Conversions API (no browser pixel).
 *
 * Body example:
 * {
 *   "eventName": "Purchase",
 *   "email": "buyer@example.com",
 *   "orderValue": 70,
 *   "currency": "EUR",
 *   "orderId": "12345",
 *   "eventSourceUrl": "https://www.portugaliptvpro.shop/obrigado"
 * }
 */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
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
    eventName: body.eventName || "Purchase",
    email: body.email,
    phone: body.phone,
    orderValue,
    currency: body.currency || "EUR",
    orderId: body.orderId,
    eventId: body.eventId,
    eventSourceUrl: body.eventSourceUrl,
    fbp: body.fbp,
    fbc: body.fbc,
    clientIpAddress: body.clientIpAddress || clientIp(request),
    clientUserAgent: body.clientUserAgent || request.headers.get("user-agent") || undefined,
    testEventCode: body.testEventCode,
  });

  if (!result.ok) {
    const status = result.error.includes("not configured") ? 503 : result.status && result.status >= 400 ? 502 : 502;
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
