/**
 * Builds a WhatsApp chat link with a prefilled order message for the chosen plan.
 * Number is never shown on the website — only used in wa.me links.
 * Override with NEXT_PUBLIC_WHATSAPP_INTL (digits only, country code included).
 */
export function getWhatsAppIntl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_WHATSAPP_INTL?.replace(/\D/g, "").trim();
  if (fromEnv) return fromEnv;
  // Internal order number only (not displayed on the site)
  return "212640606282";
}

export function buildPlanWhatsAppUrl(options: {
  planLabel: string;
  price: number;
  connections: number;
}): string {
  const { planLabel, price, connections } = options;
  const connectionLabel =
    connections === 1 ? "1 ligação" : `${connections} ligações`;
  const message = [
    `Olá PortugalIPTV 👋`,
    ``,
    `Quero comprar o seguinte plano:`,
    `• Plano: ${planLabel}`,
    `• Ligações: ${connectionLabel}`,
    `• Preço: $${price}`,
    ``,
    `Por favor, enviem-me os detalhes de pagamento e ativação.`,
  ].join("\n");

  return `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(message)}`;
}

export function openPlanWhatsApp(options: {
  planLabel: string;
  price: number;
  connections: number;
}): void {
  window.open(buildPlanWhatsAppUrl(options), "_blank", "noopener,noreferrer");
}
