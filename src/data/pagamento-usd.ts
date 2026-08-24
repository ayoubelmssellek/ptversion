/**
 * USD payment card routes (`/pagamento-usd/*`).
 * Reuses the existing Pricing `PlanCard` with hard-coded USD primary prices only.
 */

export type PagamentoUsdSlug = "1-mes" | "3-meses" | "6-meses" | "1-ano";

export type PagamentoUsdPlan = {
  slug: PagamentoUsdSlug;
  path: `/pagamento-usd/${PagamentoUsdSlug}`;
  /** Matches `plans.one` id */
  planId: "1m" | "3m" | "6m" | "1y";
  usdPrice: number;
  seoTitle: string;
  seoDescription: string;
};

export const pagamentoUsdPlans: Record<PagamentoUsdSlug, PagamentoUsdPlan> = {
  "1-mes": {
    slug: "1-mes",
    path: "/pagamento-usd/1-mes",
    planId: "1m",
    usdPrice: 12,
    seoTitle: "Pagamento USD · 1 Mês",
    seoDescription: "PortugalIPTV plano 1 Mês — pagamento $12 USD.",
  },
  "3-meses": {
    slug: "3-meses",
    path: "/pagamento-usd/3-meses",
    planId: "3m",
    usdPrice: 27,
    seoTitle: "Pagamento USD · 3 Meses",
    seoDescription: "PortugalIPTV plano 3 Meses — pagamento $27 USD.",
  },
  "6-meses": {
    slug: "6-meses",
    path: "/pagamento-usd/6-meses",
    planId: "6m",
    usdPrice: 35,
    seoTitle: "Pagamento USD · 6 Meses",
    seoDescription: "PortugalIPTV plano 6 Meses — pagamento $35 USD.",
  },
  "1-ano": {
    slug: "1-ano",
    path: "/pagamento-usd/1-ano",
    planId: "1y",
    usdPrice: 50,
    seoTitle: "Pagamento USD · 1 Ano",
    seoDescription: "PortugalIPTV plano 1 Ano — pagamento $50 USD.",
  },
};

export function getPagamentoUsdPlan(slug: PagamentoUsdSlug): PagamentoUsdPlan {
  return pagamentoUsdPlans[slug];
}
