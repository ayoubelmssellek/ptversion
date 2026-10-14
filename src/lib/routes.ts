/** Canonical marketing routes (PT IA — Phase 3–7). */

export const routes = {
  home: "/",
  oQueEIptv: "/o-que-e-iptv",
  canais: "/canais",
  precos: "/precos",
  apps: "/aplicacoes",
  faq: "/perguntas-frequentes",
  sobreNos: "/sobre-nos",
  installationGuides: "/guias-instalacao",
  blog: "/blog",
  renew: "/renovar",
  checkout: "/checkout",
  packTrimestral: "/pack-trimestral",
  packBasico: "/pack-basico",
  packPremium: "/pack-premium",
  packFamilia: "/pack-familia",
  privacy: "/politica-de-privacidade",
  terms: "/termos",
  refund: "/politica-de-reembolso",
  dmca: "/politica-dmca",
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
