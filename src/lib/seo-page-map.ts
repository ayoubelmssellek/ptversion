/**
 * Canonical keyword → URL map for PortugalIPTV SEO ops (Phase 6).
 * One primary URL per intent — do not invent doorway duplicates.
 */
export type SeoPageMapping = {
  keyword: string;
  path: string;
  priority: "A" | "B" | "C" | "avoid";
  note?: string;
};

/** Priority cheat sheet from seofllowranking.txt (+ Phase 1–5 URLs). */
export const keywordPageMap: SeoPageMapping[] = [
  // Priority A
  // High-impression informational (approved): educate only — never M3U dumps
  {
    keyword: "lista iptv portugal gratis",
    path: "/blog/iptv-legal-portugal",
    priority: "A",
    note: "Vol 720 / KD 10 — informational WINNER; no piracy doorway",
  },
  { keyword: "iptv listas portugal gratis", path: "/blog/iptv-legal-portugal", priority: "A" },
  { keyword: "iptv portugal lista gratis", path: "/blog/iptv-legal-portugal", priority: "A" },
  { keyword: "lista de iptv portugal gratis", path: "/blog/iptv-legal-portugal", priority: "A" },
  { keyword: "lista gratis iptv portugal", path: "/blog/iptv-legal-portugal", priority: "A" },
  {
    keyword: "listas iptv m3u portugal",
    path: "/blog/iptv-legal-portugal",
    priority: "A",
    note: "same intent cluster — explain M3U risks, do not host lists",
  },
  { keyword: "iptv android portugal", path: "/installation-guides/android", priority: "A" },
  { keyword: "iptv portugal android", path: "/installation-guides/android", priority: "A" },
  { keyword: "iptv smart tv portugal", path: "/installation-guides/smart-tv", priority: "A" },
  { keyword: "smart tv iptv portugal", path: "/installation-guides/smart-tv", priority: "A" },
  { keyword: "iptv smarters pro portugal", path: "/blog/iptv-smarters-pro-portugal", priority: "A" },
  { keyword: "iptv smarters portugal", path: "/blog/iptv-smarters-pro-portugal", priority: "A" },
  { keyword: "iptv smarters player portugal", path: "/blog/iptv-smarters-pro-portugal", priority: "A" },
  { keyword: "comprar iptv portugal", path: "/precos", priority: "A" },
  {
    keyword: "iptv portugal preço",
    path: "/precos",
    priority: "A",
    note: "Commercial owner per cannibalization matrix; literacy blog supports with hard link to /precos",
  },
  { keyword: "assinatura iptv portugal", path: "/precos", priority: "A" },
  {
    keyword: "pack trimestral iptv",
    path: "/pack-trimestral",
    priority: "A",
    note: "SKU leaf — 3m × 1; defer buy hub to /precos",
  },
  {
    keyword: "pack basico iptv",
    path: "/pack-basico",
    priority: "A",
    note: "SKU leaf — 1y × 1",
  },
  {
    keyword: "pack premium iptv",
    path: "/pack-premium",
    priority: "A",
    note: "SKU leaf — 1y2 × 2; not exclusive 4K tier",
  },
  {
    keyword: "pack familia iptv",
    path: "/pack-familia",
    priority: "A",
    note: "SKU leaf — 3conn × 3",
  },
  { keyword: "aplicações iptv", path: "/apps", priority: "A" },
  { keyword: "como instalar iptv", path: "/apps", priority: "A", note: "Hub overview; device steps stay on guides" },
  { keyword: "o que é iptv", path: "/o-que-e-iptv", priority: "A" },
  { keyword: "faq iptv portugal", path: "/faq", priority: "A" },
  { keyword: "iptv portugal teste", path: "/blog/teste-iptv-portugal", priority: "A" },
  { keyword: "teste iptv portugal", path: "/blog/teste-iptv-portugal", priority: "A" },
  { keyword: "melhor iptv portugal", path: "/blog/melhor-iptv-portugal-2026", priority: "A" },
  { keyword: "melhor iptv em portugal", path: "/blog/melhor-iptv-portugal-2026", priority: "A" },
  { keyword: "iptv 4k portugal", path: "/blog/iptv-4k-portugal", priority: "A" },
  { keyword: "iptv portugal 4k", path: "/blog/iptv-4k-portugal", priority: "A" },
  { keyword: "iptv player portugal", path: "/blog/top-apps-for-firestick-2026", priority: "A" },
  { keyword: "melhor app iptv portugal", path: "/blog/top-apps-for-firestick-2026", priority: "A" },
  { keyword: "box iptv portugal", path: "/blog/iptv-box-portugal", priority: "A" },
  // Priority B
  { keyword: "iptv sport tv portugal", path: "/blog/iptv-sport-tv-portugal", priority: "B" },
  { keyword: "sport tv iptv portugal", path: "/blog/iptv-sport-tv-portugal", priority: "B" },
  { keyword: "iptv sportv portugal", path: "/blog/iptv-sport-tv-portugal", priority: "B" },
  { keyword: "iptv desporto portugal", path: "/blog/iptv-sport-tv-portugal", priority: "B" },
  { keyword: "canais iptv portugal", path: "/canais", priority: "B" },
  { keyword: "benfica tv", path: "/blog/iptv-liga-portugal-e-benfica-tv", priority: "B", note: "long-tail cluster" },
  // Priority C
  { keyword: "iptv é legal em portugal", path: "/blog/iptv-legal-portugal", priority: "C" },
  { keyword: "iptv portugal legal", path: "/blog/iptv-legal-portugal", priority: "C" },
  { keyword: "iptv legal portugal", path: "/blog/iptv-legal-portugal", priority: "C" },
  { keyword: "iptv kodi portugal", path: "/blog/top-apps-for-firestick-2026", priority: "A", note: "careful — no pirate addons" },
  { keyword: "iptv provider portugal", path: "/precos", priority: "A" },
  { keyword: "buy iptv portugal", path: "/precos", priority: "A" },
  { keyword: "iptv canais portugal", path: "/canais", priority: "B" },
  { keyword: "iptv eleven sports portugal", path: "/blog/iptv-sport-tv-portugal", priority: "B" },
  { keyword: "iptv barato portugal", path: "/blog/iptv-portugal-preco-planos", priority: "A" },
  { keyword: "best iptv service portugal", path: "/blog/melhor-iptv-portugal-2026", priority: "A" },
  { keyword: "iptv portugal", path: "/", priority: "C", note: "head term — only after long-tail foothold" },
  { keyword: "portugal iptv", path: "/", priority: "C" },
  { keyword: "iptv em portugal", path: "/", priority: "C" },
  { keyword: "iptv in portugal", path: "/", priority: "C" },
  // Avoid as primary money / doorway targets
  { keyword: "iptv portugal gratis", path: "/blog/teste-iptv-portugal", priority: "avoid", note: "explain trial ≠ gratis forever" },
];

/** Paths that must stay out of sitemap / indexing. */
export const neverIndexPaths = ["/checkout", "/thank-you", "/pagamento-usd", "/api"] as const;

/** Seasonal content owners (human refresh cadence). */
export const seasonalRefreshOwners = [
  {
    path: "/canais",
    cadence: "each Liga / Champions season start",
    focus: "Sport TV, Liga, Benfica TV, Eleven availability notes",
  },
  {
    path: "/blog/iptv-sport-tv-portugal",
    cadence: "seasonal",
    focus: "rights / catalog wording",
  },
  {
    path: "/blog/iptv-liga-portugal-e-benfica-tv",
    cadence: "seasonal",
    focus: "club / jornada copy",
  },
  {
    path: "/blog/melhor-iptv-portugal-2026",
    cadence: "quarterly",
    focus: "year label, checklist, CTAs",
  },
] as const;
