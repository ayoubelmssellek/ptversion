/** Canonical marketing routes (PT IA — Phase 3–7). */

export const routes = {
  home: "/",
  oQueEIptv: "/o-que-e-iptv",
  canais: "/canais",
  precos: "/precos",
  apps: "/apps",
  faq: "/faq",
  sobreNos: "/sobre-nos",
  installationGuides: "/installation-guides",
  blog: "/blog",
  renew: "/renew",
  checkout: "/checkout",
  packTrimestral: "/pack-trimestral",
  packBasico: "/pack-basico",
  packPremium: "/pack-premium",
  packFamilia: "/pack-familia",
  privacy: "/privacy-policy",
  terms: "/terms",
  refund: "/refund-policy",
  dmca: "/dmca-policy",
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
