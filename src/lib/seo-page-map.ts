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
  { keyword: "iptv android portugal", path: "/guias-instalacao/android", priority: "A" },
  { keyword: "iptv portugal android", path: "/guias-instalacao/android", priority: "A" },
  { keyword: "iptv smart tv portugal", path: "/guias-instalacao/smart-tv", priority: "A" },
  { keyword: "smart tv iptv portugal", path: "/guias-instalacao/smart-tv", priority: "A" },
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
  { keyword: "aplicações iptv", path: "/aplicacoes", priority: "A" },
  { keyword: "como instalar iptv", path: "/aplicacoes", priority: "A", note: "Hub overview; device steps stay on guides" },
  { keyword: "o que é iptv", path: "/o-que-e-iptv", priority: "A" },
  { keyword: "faq iptv portugal", path: "/perguntas-frequentes", priority: "A" },
  { keyword: "iptv portugal teste", path: "/blog/teste-iptv-portugal", priority: "A" },
  { keyword: "teste iptv portugal", path: "/blog/teste-iptv-portugal", priority: "A" },
  { keyword: "melhor iptv portugal", path: "/blog/melhor-iptv-portugal-2026", priority: "A" },
  { keyword: "melhor iptv em portugal", path: "/blog/melhor-iptv-portugal-2026", priority: "A" },
  {
    keyword: "melhor serviço iptv portugal",
    path: "/blog/melhor-iptv-portugal-2026",
    priority: "A",
    note: "Quora/community wording — same intent as melhor IPTV",
  },
  {
    keyword: "melhor fornecedor iptv portugal",
    path: "/blog/melhor-iptv-portugal-2026",
    priority: "A",
  },
  {
    keyword: "melhor provedor iptv portugal",
    path: "/blog/melhor-iptv-portugal-2026",
    priority: "A",
  },
  {
    keyword: "melhor subscrição iptv portugal",
    path: "/blog/melhor-iptv-portugal-2026",
    priority: "A",
    note: "Commercial compare; buy still closes on /precos",
  },
  {
    keyword: "iptv confiável portugal",
    path: "/blog/melhor-iptv-portugal-2026",
    priority: "B",
  },
  {
    keyword: "assinar iptv portugal",
    path: "/precos",
    priority: "A",
  },
  {
    keyword: "catch up iptv portugal",
    path: "/perguntas-frequentes",
    priority: "B",
    note: "FAQ until dedicated post exists",
  },
  {
    keyword: "iptv vs netflix portugal",
    path: "/perguntas-frequentes",
    priority: "B",
  },
  { keyword: "iptv 4k portugal", path: "/blog/iptv-4k-portugal", priority: "A" },
  { keyword: "iptv portugal 4k", path: "/blog/iptv-4k-portugal", priority: "A" },
  { keyword: "iptv player portugal", path: "/blog/melhor-app-iptv-portugal", priority: "A" },
  { keyword: "melhor app iptv portugal", path: "/blog/melhor-app-iptv-portugal", priority: "A" },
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
  { keyword: "iptv kodi portugal", path: "/blog/melhor-app-iptv-portugal", priority: "A", note: "careful — no pirate addons" },
  { keyword: "iptv provider portugal", path: "/precos", priority: "A" },
  { keyword: "buy iptv portugal", path: "/precos", priority: "A" },
  { keyword: "iptv canais portugal", path: "/canais", priority: "B" },
  { keyword: "iptv eleven sports portugal", path: "/blog/iptv-sport-tv-portugal", priority: "B" },
  { keyword: "iptv barato portugal", path: "/blog/iptv-barato-portugal", priority: "A" },
  { keyword: "best iptv service portugal", path: "/blog/melhor-iptv-portugal-2026", priority: "A" },
  { keyword: "iptv vs cabo portugal", path: "/blog/iptv-vs-tv-cabo-portugal", priority: "A" },
  { keyword: "ver tv portuguesa no estrangeiro", path: "/blog/ver-tv-portuguesa-no-estrangeiro", priority: "A" },
  { keyword: "iptv portugal franca", path: "/blog/iptv-portugal-em-franca", priority: "B" },
  { keyword: "iptv portugal suica", path: "/blog/iptv-portugal-na-suica", priority: "B" },
  { keyword: "mundial 2026 iptv", path: "/blog/mundial-2026-iptv-portugal", priority: "A" },
  { keyword: "iptv varios dispositivos", path: "/blog/iptv-multiplos-dispositivos-portugal", priority: "A" },
  { keyword: "iptv portugal whatsapp", path: "/iptv-portugal-whatsapp", priority: "A" },
  { keyword: "revendedor iptv portugal", path: "/revendedores", priority: "A" },
  { keyword: "revendedores iptv portugal", path: "/revendedores", priority: "A" },
  { keyword: "painel iptv portugal", path: "/revendedores", priority: "B", note: "B2B reseller intent" },
  { keyword: "creditos iptv portugal", path: "/revendedores", priority: "B" },
  { keyword: "conversor m3u xtream", path: "/conversor-m3u-xtream", priority: "A" },
  { keyword: "verificador conta iptv", path: "/verificador-conta-iptv", priority: "A" },
  { keyword: "atualizar lista m3u", path: "/atualizar-lista-m3u", priority: "B" },
  { keyword: "iptv canais em falta", path: "/blog/iptv-canais-em-falta", priority: "A" },
  { keyword: "epg nao carrega", path: "/blog/epg-nao-carrega", priority: "B" },
  { keyword: "internet para iptv", path: "/blog/internet-para-iptv", priority: "B" },
  { keyword: "ver futebol iptv portugal", path: "/blog/ver-futebol-iptv-portugal", priority: "B" },
  { keyword: "tivimate portugal", path: "/blog/tivimate-portugal", priority: "B" },
  { keyword: "xtream codes portugal", path: "/blog/xtream-codes-portugal", priority: "B" },
  { keyword: "iptv tuga", path: "/blog/iptv-tuga", priority: "B" },
  { keyword: "vpn iptv portugal", path: "/blog/vpn-iptv-portugal", priority: "C", note: "careful — no VPN upsell required" },
  { keyword: "vantagens iptv portugal", path: "/blog/vantagens-iptv-portugal", priority: "B" },
  { keyword: "glossario iptv", path: "/blog/glossario-iptv-portugal", priority: "C" },
  { keyword: "iptv portugal", path: "/", priority: "C", note: "head term — only after long-tail foothold" },
  { keyword: "portugal iptv", path: "/", priority: "C" },
  { keyword: "iptv em portugal", path: "/", priority: "C" },
  { keyword: "iptv in portugal", path: "/", priority: "C" },
  // Avoid as primary money / doorway targets
  { keyword: "iptv portugal gratis", path: "/blog/teste-iptv-portugal", priority: "avoid", note: "explain trial ≠ gratis forever" },
];

/** Paths that must stay out of sitemap / indexing. */
export const neverIndexPaths = ["/checkout", "/obrigado", "/pay", "/pagamento-usd", "/api"] as const;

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
