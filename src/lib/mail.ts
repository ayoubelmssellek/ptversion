import nodemailer from "nodemailer";
import { getWhatsAppIntl } from "@/lib/whatsapp";

export type OrderPayload = {
  orderId: string;
  planId: string;
  planLabel: string;
  productName: string;
  price: number;
  /** Fixed USD checkout amount; omit/null for legacy SKUs without mapping. */
  usdPrice?: number | null;
  connections: number;
  email: string;
  name: string;
  whatsapp?: string;
  country?: string;
};

function priceLines(order: OrderPayload) {
  const eur = money(order.price);
  if (order.usdPrice == null) return { eur, usdLine: null as string | null, combined: eur };
  const usdLine = `≈ $${Math.round(order.usdPrice)} USD at checkout`;
  return { eur, usdLine, combined: `${eur} (${usdLine})` };
}

function buildOrderWhatsAppUrl(order: OrderPayload) {
  const connectionLabel =
    order.connections === 1 ? "1 ligação" : `${order.connections} ligações`;
  const { eur, usdLine } = priceLines(order);
  const message = [
    `Olá PortugalIPTV 👋`,
    ``,
    `Acabei de fazer uma encomenda no website.`,
    `• Order: #${order.orderId}`,
    `• Plano: ${order.productName}`,
    `• Ligações: ${connectionLabel}`,
    `• Preço: ${eur}`,
    usdLine ? `• Checkout USD: ${usdLine}` : null,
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
  const { combined } = priceLines(order);

  return `
  <div style="font-family:Arial,sans-serif;line-height:1.5;color:#111;max-width:560px">
    <h1 style="font-size:22px;margin:0 0 12px">Obrigado pela sua encomenda!</h1>
    <p>Olá ${greetingName},</p>
    <p>Recebemos a sua encomenda PortugalIPTV <strong>#${escapeHtml(order.orderId)}</strong>.</p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0">
      <tr><td style="padding:6px 0">Plano</td><td style="padding:6px 0;text-align:right"><strong>${escapeHtml(order.productName)}</strong></td></tr>
      <tr><td style="padding:6px 0">Ligações</td><td style="padding:6px 0;text-align:right">${order.connections}</td></tr>
      <tr><td style="padding:6px 0">Total</td><td style="padding:6px 0;text-align:right"><strong>${escapeHtml(combined)}</strong></td></tr>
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
  const { combined } = priceLines(order);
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
      <tr><td style="padding:6px 0">Total</td><td style="padding:6px 0;text-align:right"><strong>${escapeHtml(combined)}</strong></td></tr>
    </table>
    <p>Send the customer a payment link by WhatsApp or email. Match the USD checkout amount exactly when using USD/Contra.</p>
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
  const { combined } = priceLines(order);

  await transporter.sendMail({
    from,
    to: order.email,
    subject: `PortugalIPTV encomenda #${order.orderId} — próximos passos`,
    html: customerHtml(order),
    text: [
      `Obrigado pela sua encomenda #${order.orderId}.`,
      `Plano: ${order.productName}`,
      `Ligações: ${order.connections}`,
      `Total: ${combined}`,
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
    subject: `[Order] #${order.orderId} — ${order.productName} — ${combined}`,
    html: adminHtml(order),
    text: [
      `New order #${order.orderId}`,
      `Name: ${order.name}`,
      `Email: ${order.email}`,
      `WhatsApp: ${order.whatsapp || "—"}`,
      `Country: ${order.country || "—"}`,
      `Plan: ${order.productName}`,
      `Connections: ${order.connections}`,
      `Total: ${combined}`,
    ].join("\n"),
  });

  return { sent: true as const };
}
