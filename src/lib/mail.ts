import nodemailer from "nodemailer";
import { getWhatsAppIntl } from "@/lib/whatsapp";

export type OrderPayload = {
  orderId: string;
  planId: string;
  planLabel: string;
  productName: string;
  price: number;
  connections: number;
  email: string;
  name: string;
  whatsapp?: string;
  country?: string;
};

export type ReviewSubmissionPayload = {
  name: string;
  email: string;
  location: string;
  rating: number;
  comment: string;
};

function buildOrderWhatsAppUrl(order: OrderPayload) {
  const connectionLabel =
    order.connections === 1 ? "1 ligação" : `${order.connections} ligações`;
  const message = [
    `Olá PortugalIPTV 👋`,
    ``,
    `Acabei de fazer uma encomenda no website.`,
    `• Order: #${order.orderId}`,
    `• Plano: ${order.productName}`,
    `• Ligações: ${connectionLabel}`,
    `• Preço: ${money(order.price)}`,
    order.name ? `• Nome: ${order.name}` : null,
    order.email ? `• Email: ${order.email}` : null,
    ``,
    `Por favor, enviem-me o link de pagamento e os detalhes de ativação.`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(message)}`;
}

function requiredEnv(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) {
    throw new Error(`Missing email env: ${key}`);
  }
  return value;
}

export function isMailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.SMTP_FROM?.trim() &&
      process.env.ORDER_NOTIFY_EMAIL?.trim(),
  );
}

export function createMailTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim() || "smtp.hostinger.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true, // 465 = SSL
    auth: {
      user: requiredEnv("SMTP_USER"),
      pass: requiredEnv("SMTP_PASS"),
    },
  });
}

function money(amount: number) {
  return `€${Math.round(amount)}`;
}

function customerHtml(order: OrderPayload) {
  const whatsappUrl = buildOrderWhatsAppUrl(order);
  const greetingName = escapeHtml(order.name || "cliente");

  return `
  <div style="font-family:Arial,sans-serif;line-height:1.5;color:#111;max-width:560px">
    <h1 style="font-size:22px;margin:0 0 12px">Obrigado pela sua encomenda!</h1>
    <p>Olá ${greetingName},</p>
    <p>Recebemos a sua encomenda PortugalIPTV <strong>#${escapeHtml(order.orderId)}</strong>.</p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0">
      <tr><td style="padding:6px 0">Plano</td><td style="padding:6px 0;text-align:right"><strong>${escapeHtml(order.productName)}</strong></td></tr>
      <tr><td style="padding:6px 0">Ligações</td><td style="padding:6px 0;text-align:right">${order.connections}</td></tr>
      <tr><td style="padding:6px 0">Total</td><td style="padding:6px 0;text-align:right"><strong>${money(order.price)}</strong></td></tr>
    </table>
    <p><strong>Próximos passos</strong></p>
    <ol>
      <li>
        Se tiver WhatsApp, contacte-nos pela página de agradecimento ou clique no botão abaixo para receber o link de pagamento mais rápido.
        <div style="margin:14px 0 8px">
          <a href="${whatsappUrl}" style="display:inline-block;background:#25D366;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 18px;border-radius:4px">
            Abrir chat no WhatsApp
          </a>
        </div>
        <p style="margin:0 0 8px;font-size:13px;color:#555;word-break:break-all">
          Ou copie este link: <a href="${whatsappUrl}" style="color:#25D366">${escapeHtml(whatsappUrl)}</a>
        </p>
      </li>
      <li>Se não tiver WhatsApp, responda a este email ou aguarde — enviaremos o seu <strong>link de pagamento seguro</strong> aqui.</li>
      <li>Após o pagamento, ativamos a sua conta e ajudamos na instalação.</li>
    </ol>
    <p style="color:#555;font-size:13px">PortugalIPTV · support@portugaliptvpro.shop</p>
  </div>`;
}

function adminHtml(order: OrderPayload) {
  return `
  <div style="font-family:Arial,sans-serif;line-height:1.5;color:#111;max-width:560px">
    <h1 style="font-size:22px;margin:0 0 12px">New order #${escapeHtml(order.orderId)}</h1>
    <table style="width:100%;border-collapse:collapse;margin:16px 0">
      <tr><td style="padding:6px 0">Name</td><td style="padding:6px 0;text-align:right">${escapeHtml(order.name)}</td></tr>
      <tr><td style="padding:6px 0">Email</td><td style="padding:6px 0;text-align:right">${escapeHtml(order.email)}</td></tr>
      <tr><td style="padding:6px 0">WhatsApp</td><td style="padding:6px 0;text-align:right">${escapeHtml(order.whatsapp || "—")}</td></tr>
      <tr><td style="padding:6px 0">Country</td><td style="padding:6px 0;text-align:right">${escapeHtml(order.country || "—")}</td></tr>
      <tr><td style="padding:6px 0">Plan</td><td style="padding:6px 0;text-align:right">${escapeHtml(order.productName)}</td></tr>
      <tr><td style="padding:6px 0">Plan ID</td><td style="padding:6px 0;text-align:right">${escapeHtml(order.planId)}</td></tr>
      <tr><td style="padding:6px 0">Connections</td><td style="padding:6px 0;text-align:right">${order.connections}</td></tr>
      <tr><td style="padding:6px 0">Total</td><td style="padding:6px 0;text-align:right"><strong>${money(order.price)}</strong></td></tr>
    </table>
    <p>Send the customer a payment link by WhatsApp or email.</p>
  </div>`;
}

function reviewAdminHtml(review: ReviewSubmissionPayload) {
  return `
  <div style="font-family:Arial,sans-serif;line-height:1.5;color:#111;max-width:560px">
    <h1 style="font-size:22px;margin:0 0 12px">Nova avaliação no site</h1>
    <table style="width:100%;border-collapse:collapse;margin:16px 0">
      <tr><td style="padding:6px 0">Nome</td><td style="padding:6px 0;text-align:right">${escapeHtml(review.name)}</td></tr>
      <tr><td style="padding:6px 0">Email</td><td style="padding:6px 0;text-align:right">${escapeHtml(review.email)}</td></tr>
      <tr><td style="padding:6px 0">Localidade</td><td style="padding:6px 0;text-align:right">${escapeHtml(review.location || "—")}</td></tr>
      <tr><td style="padding:6px 0">Classificação</td><td style="padding:6px 0;text-align:right"><strong>${review.rating}/5</strong></td></tr>
    </table>
    <p style="white-space:pre-wrap;border-top:1px solid #eee;padding-top:12px">${escapeHtml(review.comment)}</p>
    <p style="color:#555;font-size:13px">Reveja e, se aprovar, adicione a src/data/client-reviews.json</p>
  </div>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Sends order confirmation to the customer and a copy to your inbox. */
export async function sendOrderEmails(order: OrderPayload) {
  if (!isMailConfigured()) {
    return { sent: false as const, reason: "SMTP not configured" };
  }

  const transporter = createMailTransport();
  const from = requiredEnv("SMTP_FROM");
  const notifyTo = requiredEnv("ORDER_NOTIFY_EMAIL");

  const whatsappUrl = buildOrderWhatsAppUrl(order);

  await transporter.sendMail({
    from,
    to: order.email,
    subject: `PortugalIPTV encomenda #${order.orderId} — próximos passos`,
    html: customerHtml(order),
    text: [
      `Obrigado pela sua encomenda #${order.orderId}.`,
      `Plano: ${order.productName}`,
      `Ligações: ${order.connections}`,
      `Total: ${money(order.price)}`,
      ``,
      `Próximos passos:`,
      `1) Se tiver WhatsApp, contacte-nos pela página de agradecimento ou abra este link para o link de pagamento mais rápido:`,
      whatsappUrl,
      `2) Se não tiver WhatsApp, responda a este email ou aguarde — enviaremos o link de pagamento seguro aqui.`,
      `3) Após o pagamento, ativamos a sua conta e ajudamos na instalação.`,
      ``,
      `PortugalIPTV · support@portugaliptvpro.shop`,
    ].join("\n"),
  });

  await transporter.sendMail({
    from,
    to: notifyTo,
    replyTo: order.email,
    subject: `[Order] #${order.orderId} — ${order.productName} — ${money(order.price)}`,
    html: adminHtml(order),
    text: [
      `New order #${order.orderId}`,
      `Name: ${order.name}`,
      `Email: ${order.email}`,
      `WhatsApp: ${order.whatsapp || "—"}`,
      `Country: ${order.country || "—"}`,
      `Plan: ${order.productName}`,
      `Connections: ${order.connections}`,
      `Total: ${money(order.price)}`,
    ].join("\n"),
  });

  return { sent: true as const };
}

export type PaidNotifyPayload = {
  orderId: string;
  euros: number;
  currency: string;
  buyerEmail: string;
  buyerName: string;
  linkLabel?: string;
  paidAt?: string;
  eventLabel?: string;
};

function isFakeBuyerEmail(email: string) {
  const e = email.trim().toLowerCase();
  return (
    !e.includes("@") ||
    e.endsWith("@example.com") ||
    e.endsWith("@example.org") ||
    e.endsWith("@test.com")
  );
}

/** After checkout.paid — email your inbox first, then buyer (this site's SMTP). */
export async function sendPaidNotifyEmails(paid: PaidNotifyPayload) {
  if (!isMailConfigured()) {
    return {
      sent: false as const,
      adminSent: false,
      buyerSent: false,
      reason: "SMTP not configured",
    };
  }

  const transporter = createMailTransport();
  const from = requiredEnv("SMTP_FROM");
  const notifyTo = requiredEnv("ORDER_NOTIFY_EMAIL");
  const brand = from.replace(/^"?([^"<]+).*$/, "$1").trim() || "Support";
  const amount = `${paid.euros.toFixed(2)} ${paid.currency}`;
  const name = paid.buyerName || "customer";
  const buyer = paid.buyerEmail.trim();

  // Admin first — never blocked by a bad/fake buyer address.
  await transporter.sendMail({
    from,
    to: notifyTo,
    replyTo: buyer.includes("@") && !isFakeBuyerEmail(buyer) ? buyer : undefined,
    subject: `[Paid] #${paid.orderId} — ${amount}`,
    text: [
      `Payment confirmed (Stripe / PayControl). Activate the account.`,
      ``,
      paid.eventLabel ? `Event: ${paid.eventLabel}` : null,
      `Order: ${paid.orderId}`,
      `Amount: ${amount}`,
      `Email: ${buyer || "—"}`,
      `Name: ${paid.buyerName || "—"}`,
      paid.linkLabel ? `Link: ${paid.linkLabel}` : null,
      paid.paidAt ? `Paid at: ${paid.paidAt}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  let buyerSent = false;
  let buyerError: string | undefined;
  if (buyer && !isFakeBuyerEmail(buyer)) {
    try {
      await transporter.sendMail({
        from,
        to: buyer,
        subject: `${brand} — payment received #${paid.orderId}`,
        text: [
          `Hi ${name},`,
          ``,
          `We received your payment for order #${paid.orderId} (${amount}).`,
          `We will activate your account and contact you shortly.`,
          ``,
          `If you need help, reply to this email.`,
          ``,
          brand,
        ].join("\n"),
      });
      buyerSent = true;
    } catch (err) {
      buyerError = err instanceof Error ? err.message : String(err);
      console.error("[mail] paid buyer mail failed", buyerError);
    }
  }

  return { sent: true as const, adminSent: true, buyerSent, buyerError };
}

/** Notifies your inbox when a visitor submits a review on /avaliacoes. */
export async function sendReviewSubmissionEmail(review: ReviewSubmissionPayload) {
  if (!isMailConfigured()) {
    return { sent: false as const, reason: "SMTP not configured" };
  }

  const transporter = createMailTransport();
  const from = requiredEnv("SMTP_FROM");
  const notifyTo = requiredEnv("ORDER_NOTIFY_EMAIL");

  await transporter.sendMail({
    from,
    to: notifyTo,
    replyTo: review.email,
    subject: `[Avaliação] ${review.rating}/5 — ${review.name}`,
    html: reviewAdminHtml(review),
    text: [
      `Nova avaliação no site`,
      `Nome: ${review.name}`,
      `Email: ${review.email}`,
      `Localidade: ${review.location || "—"}`,
      `Classificação: ${review.rating}/5`,
      ``,
      review.comment,
    ].join("\n"),
  });

  return { sent: true as const };
}
