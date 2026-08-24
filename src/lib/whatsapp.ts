/**
 * Builds a WhatsApp chat link with a prefilled order message for the chosen plan.
 * Number is never shown on the website — only used in wa.me links.
 */
export function getWhatsAppIntl(): string {
  // Internal order number only (not displayed on the site)
  return "212637573773";
}

export function buildPlanWhatsAppUrl(options: {
  planLabel: string;
  price: number;
  usdPrice?: number | null;
  connections: number;
}): string {
  const { planLabel, price, usdPrice, connections } = options;
  const connectionLabel =
    connections === 1 ? "1 ligação" : `${connections} ligações`;
  const message = [
    `Olá PortugalIPTV 👋`,
    ``,
    `Quero comprar o seguinte plano:`,
    `• Plano: ${planLabel}`,
    `• Ligações: ${connectionLabel}`,
    `• Preço: €${price}`,
    usdPrice != null ? `• Checkout USD: ≈ $${Math.round(usdPrice)} USD at checkout` : null,
    ``,
    `Por favor, enviem-me os detalhes de pagamento e ativação.`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(message)}`;
}

export function openPlanWhatsApp(options: {
  planLabel: string;
  price: number;
  usdPrice?: number | null;
  connections: number;
}): void {
  window.open(buildPlanWhatsAppUrl(options), "_blank", "noopener,noreferrer");
}
