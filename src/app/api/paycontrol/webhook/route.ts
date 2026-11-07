import { NextResponse } from "next/server";
import { createMailTransport, isMailConfigured } from "@/lib/mail";
import { isMetaCapiConfigured, sendMetaCapiEvent } from "@/lib/meta-capi";
import type { PaycontrolWebhookEvent } from "@/lib/paycontrol";
import { verifyPaycontrolSignature } from "@/lib/paycontrol";

function notifyEmail(): string {
  return process.env.ORDER_NOTIFY_EMAIL?.trim() || "";
}

function webhookSecret(): string {
  return process.env.PAYCONTROL_WEBHOOK_SECRET?.trim() || "";
}

/**
 * PayControl → your system.
 * Set in PayControl Notifications:
 *   https://www.portugaliptvpro.shop/api/paycontrol/webhook
 * On first save, copy the secret into PAYCONTROL_WEBHOOK_SECRET.
 */
export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature =
    request.headers.get("x-paycontrol-signature") || request.headers.get("X-Paycontrol-Signature");
  const secret = webhookSecret();

  if (!secret) {
    console.error("[paycontrol/webhook] PAYCONTROL_WEBHOOK_SECRET missing");
    return NextResponse.json({ ok: false, error: "misconfigured" }, { status: 503 });
  }

  if (!verifyPaycontrolSignature(rawBody, signature, secret)) {
    return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 401 });
  }

  let event: PaycontrolWebhookEvent;
  try {
    event = JSON.parse(rawBody) as PaycontrolWebhookEvent;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  try {
    await handleEvent(event);
  } catch (err) {
    console.error("[paycontrol/webhook] handler", event?.id, event?.type, err);
  }

  return NextResponse.json({ ok: true });
}

async function handleEvent(event: PaycontrolWebhookEvent) {
  const checkout = event.checkout;
  if (!checkout) return;

  console.info("[paycontrol/webhook]", {
    eventId: event.id,
    type: event.type,
    checkoutId: checkout.id,
    orderId: checkout.order_id,
    status: checkout.status,
    amount: checkout.amount,
  });

  if (event.type !== "checkout.paid" && checkout.status !== "paid") {
    return;
  }

  const euros = checkout.amount / 100;
  const orderRef = checkout.order_id || checkout.id;
  const buyerEmail = checkout.payment?.email || checkout.email || "";

  // True purchase — server → Meta CAPI (no browser pixel).
  // event_source_url is forced to a neutral (non-IPTV) domain inside sendMetaCapiEvent.
  if (isMetaCapiConfigured()) {
    try {
      await sendMetaCapiEvent({
        eventName: "Purchase",
        email: buyerEmail || undefined,
        orderValue: euros,
        currency: (checkout.currency || "EUR").toUpperCase(),
        orderId: String(orderRef),
        eventId: `purchase_${orderRef}`,
      });
    } catch (err) {
      console.error("[paycontrol/webhook] meta-capi", err);
    }
  }

  const to = notifyEmail();
  const from = process.env.SMTP_FROM?.trim() || "";
  if (!to || !from || !isMailConfigured()) {
    console.error("[paycontrol/webhook] paid but mail skipped", {
      orderRef,
      hasNotifyTo: Boolean(to),
      hasFrom: Boolean(from),
      mailConfigured: isMailConfigured(),
    });
    return;
  }

  const subject = `[Paid] #${orderRef} — ${euros.toFixed(2)} ${checkout.currency}`;
  const text = [
    `Payment confirmed (Stripe / PayControl). Activate the account.`,
    ``,
    `Event: ${event.type} (#${event.id})`,
    `Checkout: ${checkout.id}`,
    `Order: ${orderRef}`,
    `Status: ${checkout.status}`,
    `Amount: ${euros.toFixed(2)} ${checkout.currency}`,
    `Email: ${buyerEmail || "—"}`,
    `Name: ${checkout.payment?.name || checkout.name || "—"}`,
    `Link: ${checkout.link_name || checkout.link_id || "—"}`,
    `Paid at: ${checkout.paid_at || event.at}`,
  ].join("\n");

  try {
    const transporter = createMailTransport();
    await transporter.sendMail({ from, to, subject, text });
    console.info("[paycontrol/webhook] paid mail sent", { orderRef, to, subject });
  } catch (err) {
    console.error("[paycontrol/webhook] paid mail FAILED", { orderRef, to, err });
  }
}
