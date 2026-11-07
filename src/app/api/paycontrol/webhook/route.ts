import { NextResponse } from "next/server";
import { isMailConfigured, sendPaidNotifyEmails } from "@/lib/mail";
import { getSiteMarket, marketFromOrderId, webhookForwardUrl } from "@/lib/market";
import { isMetaCapiConfigured, sendMetaCapiEvent } from "@/lib/meta-capi";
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

  if (isMetaCapiConfigured()) {
    try {
      await sendMetaCapiEvent({
        eventName: "Purchase",
        email: buyerEmail || undefined,
        orderValue: euros,
        currency: (checkout.currency || "EUR").toUpperCase(),
        orderId: orderRef,
        eventId: `purchase_${orderRef}`,
      });
    } catch (err) {
      console.error("[paycontrol/webhook] meta-capi", err);
    }
  }

  if (!isMailConfigured()) {
    console.error("[paycontrol/webhook] paid but mail skipped", {
      orderRef,
      mailConfigured: false,
    });
    return { status: "skipped" as const, reason: "smtp_not_configured", orderRef };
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
    };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    console.error("[paycontrol/webhook] paid mail FAILED", { orderRef, err });
    return { status: "failed" as const, orderRef, error };
  }
}
