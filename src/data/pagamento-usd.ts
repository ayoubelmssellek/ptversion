/**
 * USD payment landings only (`/pagamento-usd/*`).
 * Hard-coded commercial USD amounts — not derived from FX.
 * EUR values match the live 1-connection SKUs; main site stays EUR-only.
 */

export type PagamentoUsdSlug = "1-mes" | "3-meses" | "6-meses" | "1-ano";

export type PagamentoUsdPlan = {
  slug: PagamentoUsdSlug;
  path: `/pagamento-usd/${PagamentoUsdSlug}`;
  /** Checkout plan id for `/checkout?plan=` */
  planId: "1m" | "3m" | "6m" | "1y";
  name: string;
  durationLabel: string;
  connections: 1;
  eurPrice: number;
  usdPrice: number;
  seoTitle: string;
  seoDescription: string;
};

export const pagamentoUsdPlans: Record<PagamentoUsdSlug, PagamentoUsdPlan> = {
  "1-mes": {
    slug: "1-mes",
    path: "/pagamento-usd/1-mes",
    planId: "1m",
    name: "1 Month Plan",
    durationLabel: "1 month",
    connections: 1,
    eurPrice: 11,
    usdPrice: 12,
    seoTitle: "Pay 1 Month IPTV — €11 · $12 USD",
    seoDescription:
      "PortugalIPTV 1 Month · 1 connection. Reference price €11. USD checkout payment $12.",
  },
  "3-meses": {
    slug: "3-meses",
    path: "/pagamento-usd/3-meses",
    planId: "3m",
    name: "3 Months Plan",
    durationLabel: "3 months",
    connections: 1,
    eurPrice: 25,
    usdPrice: 27,
    seoTitle: "Pay 3 Months IPTV — €25 · $27 USD",
    seoDescription:
      "PortugalIPTV 3 Months · 1 connection. Reference price €25. USD checkout payment $27.",
  },
  "6-meses": {
    slug: "6-meses",
    path: "/pagamento-usd/6-meses",
    planId: "6m",
    name: "6 Months Plan",
    durationLabel: "6 months",
    connections: 1,
    eurPrice: 32,
    usdPrice: 35,
    seoTitle: "Pay 6 Months IPTV — €32 · $35 USD",
    seoDescription:
      "PortugalIPTV 6 Months · 1 connection. Reference price €32. USD checkout payment $35.",
  },
  "1-ano": {
    slug: "1-ano",
    path: "/pagamento-usd/1-ano",
    planId: "1y",
    name: "1 Year Plan",
    durationLabel: "1 year",
    connections: 1,
    eurPrice: 45,
    usdPrice: 50,
    seoTitle: "Pay 1 Year IPTV — €45 · $50 USD",
    seoDescription:
      "PortugalIPTV 1 Year · 1 connection. Reference price €45. USD checkout payment $50.",
  },
};

export const pagamentoUsdSlugList = Object.keys(pagamentoUsdPlans) as PagamentoUsdSlug[];

export function getPagamentoUsdPlan(slug: PagamentoUsdSlug): PagamentoUsdPlan {
  return pagamentoUsdPlans[slug];
}

export function checkoutHrefForPagamentoUsd(plan: PagamentoUsdPlan): string {
  return `/checkout?plan=${encodeURIComponent(plan.planId)}&connections=${plan.connections}`;
}
