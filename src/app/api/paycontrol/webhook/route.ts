import { NextResponse } from "next/server";
import { isMailConfigured, sendPaidNotifyEmails } from "@/lib/mail";
import { getSiteMarket, marketFromOrderId, webhookForwardUrl } from "@/lib/market";
import { isMetaCapiConfigured, sendMetaCapiEvent } from "@/lib/meta-capi";
import { peekOrderContext } from "@/lib/order-context";
import type { PaycontrolWebhookEvent } from "@/lib/paycontrol";
import {
  normalizeWebhookSecret,
  verifyPaycontrolSignatureDetailed,
} from "@/lib/paycontrol";
import crypto from "crypto";

function webhookSecret(): string {
  return normalizeWebhookSecret(process.env.PAYCONTROL_WEBHOOK_SECRET);
}

/**
 * PayControl → PT hub (only URL in PayControl Notifications).
 * Orders prefixed ES-/FR-/NL- are forwarded to that site so each uses its own SMTP.
 *   https://www.portugaliptvpro.shop/api/paycontrol/webhook
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature =
    request.headers.get("x-paycontrol-signature") || request.headers.get("X-Paycontrol-Signature");
  const secret = webhookSecret();
  const alreadyForwarded = request.headers.get("x-paycontrol-forwarded") === "1";

  if (!secret) {
    console.error("[paycontrol/webhook] PAYCONTROL_WEBHOOK_SECRET missing");
    return NextResponse.json({ ok: false, error: "misconfigured" }, { status: 503 });
  }

  const verified = verifyPaycontrolSignatureDetailed(rawBody, signature, secret);
  if (!verified.ok) {
    const secretFp = crypto.createHash("sha256").update(secret).digest("hex").slice(0, 8);
    console.error("[paycontrol/webhook] signature failed", {
      reason: verified.reason,
      secretLen: secret.length,
      secretFp,
    });
    return NextResponse.json(
      {
        ok: false,
        error: verified.reason === "expired" ? "signature_expired" : "invalid_signature",
        reason: verified.reason,
        secretLen: secret.length,
        secretFp,
      },
      { status: 401 },
    );
  }

  let event: PaycontrolWebhookEvent;
  try {
    event = JSON.parse(rawBody) as PaycontrolWebhookEvent;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  try {
    const orderRef = String(event.checkout?.order_id || event.checkout?.id || "");
    const targetMarket = marketFromOrderId(orderRef);
    const localMarket = getSiteMarket();

    if (!alreadyForwarded && targetMarket !== localMarket) {
      const forwardTo = webhookForwardUrl(targetMarket);
      if (forwardTo) {
        console.info("[paycontrol/webhook] forwarding", {
          orderRef,
          from: localMarket,
          to: targetMarket,
          forwardTo,
        });
        const fwd = await fetch(forwardTo, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Paycontrol-Signature": signature || "",
            "X-Paycontrol-Forwarded": "1",
          },
          body: rawBody,
        });
        const fwdText = await fwd.text();
        console.info("[paycontrol/webhook] forward result", {
          status: fwd.status,
          body: fwdText.slice(0, 200),
        });
        return NextResponse.json({ ok: true, forwarded: targetMarket });
      }
      console.error("[paycontrol/webhook] no forward URL for market", targetMarket, orderRef);
    }

    const mail = await handleEvent(event);
    return NextResponse.json({ ok: true, market: getSiteMarket(), mail });
  } catch (err) {
    console.error("[paycontrol/webhook] handler", event?.id, event?.type, err);
    return NextResponse.json({
      ok: true,
      mail: { status: "handler_error", error: err instanceof Error ? err.message : String(err) },
    });
  }
}

/**
 * buyer_id is built as `<email>_<orderId>` (toPaycontrolBuyerId). PayControl sends no order_id
 * when a buyer pays a second time at the same address, but keeps the buyer_id.
 */
function orderIdFromBuyerId(buyerId: string | null | undefined): string | undefined {
  return String(buyerId || "").match(/(?:PT|ES|FR|NL)-\d+-\d+$/)?.[0];
}

async function handleEvent(event: PaycontrolWebhookEvent) {
  const checkout = event.checkout;
  if (!checkout) return { status: "ignored" as const, reason: "no_checkout" };

  console.info("[paycontrol/webhook]", {
    eventId: event.id,
    type: event.type,
    checkoutId: checkout.id,
    orderId: checkout.order_id,
    status: checkout.status,
    amount: checkout.amount,
    market: getSiteMarket(),
  });

  if (event.type !== "checkout.paid" && checkout.status !== "paid") {
    return { status: "ignored" as const, reason: "not_paid" };
  }

  const euros = checkout.amount / 100;
  const orderRef = String(checkout.order_id || checkout.id);
  const buyerEmail = checkout.payment?.email || checkout.email || "";
  const buyerName = checkout.payment?.name || checkout.name || "";

  const contextKey = checkout.order_id || orderIdFromBuyerId(checkout.buyer_id) || orderRef;
  const buyerContext = await peekOrderContext(contextKey);
  if (!buyerContext) {
    console.warn("[paycontrol/webhook] no order context for Purchase", { orderRef, contextKey });
  }

  const purchaseEventId = `purchase_${orderRef}`;
  let meta: { sent: boolean; status?: number; error?: string; context: boolean } = {
    sent: false,
    error: "not_configured",
    context: Boolean(buyerContext),
  };
  if (isMetaCapiConfigured()) {
    const result = await sendMetaCapiEvent({
      eventName: "Purchase",
      email: buyerEmail || undefined,
      orderValue: euros,
      currency: (checkout.currency || "EUR").toUpperCase(),
      orderId: orderRef,
      eventId: purchaseEventId,
      eventSourceUrl: buyerContext?.path || "/checkout",
      fbc: buyerContext?.fbc,
      fbp: buyerContext?.fbp,
      clientIpAddress: buyerContext?.ip,
      clientUserAgent: buyerContext?.ua,
    });
    meta = result.ok
      ? { sent: true, context: Boolean(buyerContext) }
      : { sent: false, status: result.status, error: result.error, context: Boolean(buyerContext) };
    if (!result.ok) {
      console.error("[paycontrol/webhook] meta Purchase not sent", {
        orderRef,
        eventId: purchaseEventId,
        status: result.status,
        error: result.error,
      });
    }
  }

  if (!isMailConfigured()) {
    console.error("[paycontrol/webhook] paid but mail skipped", {
      orderRef,
      mailConfigured: false,
    });
    return { status: "skipped" as const, reason: "smtp_not_configured", orderRef, meta };
  }

  try {
    const result = await sendPaidNotifyEmails({
      orderId: orderRef,
      euros,
      currency: checkout.currency || "EUR",
      buyerEmail,
      buyerName,
      linkLabel: String(checkout.link_name || checkout.link_id || ""),
      paidAt: checkout.paid_at || event.at,
      eventLabel: `${event.type} (#${event.id})`,
    });
    console.info("[paycontrol/webhook] paid mail sent", {
      orderRef,
      adminSent: result.adminSent,
      buyerSent: result.buyerSent,
      toNotify: process.env.ORDER_NOTIFY_EMAIL,
      buyerError: result.buyerError,
    });
    return {
      status: "sent" as const,
      orderRef,
      adminSent: result.adminSent,
      buyerSent: result.buyerSent,
      notifyTo: process.env.ORDER_NOTIFY_EMAIL,
      buyerError: result.buyerError,
      meta,
    };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error("[paycontrol/webhook] paid mail FAILED", { orderRef, err });
    return { status: "failed" as const, orderRef, error, meta };
  }
}
