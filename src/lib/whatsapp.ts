/**
 * Builds a WhatsApp chat link with a prefilled order message for the chosen plan.
 * Number is never shown on the website — only used in wa.me links.
 */
export function getWhatsAppIntl(): string {
  // Internal order number only (not displayed on the site)
  return "212637573773";
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(message)}`;
}

/** Prefill for the floating button and footer chat link — general info (always on). */
export function buildContactWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    [
      "Olá PortugalIPTV 👋",
      "",
      "Quero informações sobre IPTV Portugal.",
      "Pode ser um plano, pagamento ou ajuda com a instalação.",
    ].join("\n"),
  );
}

/** Prefill for 24h trial requests (hero, banner, CTAs). */
export function buildTestWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    [
      "Olá PortugalIPTV 👋",
      "",
      "Quero pedir o teste grátis de 24 horas.",
      "Dispositivo principal: (ex.: Smart TV / Fire Stick / Android)",
    ].join("\n"),
  );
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
    `• Preço: €${price}`,
    ``,
    `Por favor, enviem-me os detalhes de pagamento e ativação.`,
  ].join("\n");

  return buildWhatsAppUrl(message);
}

export function openPlanWhatsApp(options: {
  planLabel: string;
  price: number;
  connections: number;
}): void {
  window.open(buildPlanWhatsAppUrl(options), "_blank", "noopener,noreferrer");
}
