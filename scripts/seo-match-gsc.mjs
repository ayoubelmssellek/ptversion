#!/usr/bin/env node
/**
 * Phase 6 — match GSC query export to keywords.json + seo-page-map.
 *
 * Usage:
 *   node scripts/seo-match-gsc.mjs
 *   node scripts/seo-match-gsc.mjs path/to/gsc-queries.csv
 *
 * GSC CSV: Performance → Queries → Export (columns usually include
 * Top queries / Query, Clicks, Impressions, CTR, Position).
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

/** Doorway-ish lista/m3u spam — exclude our approved explainer queries. */
function isAvoidIntentQuery(query) {
  const q = String(query || "")
    .toLowerCase()
    .trim();
  if (
    q === "lista iptv portugal gratis" ||
    q === "iptv listas portugal gratis" ||
    q === "iptv portugal lista gratis" ||
    q === "lista de iptv portugal gratis" ||
    q === "lista gratis iptv portugal" ||
    q === "listas iptv m3u portugal"
  ) {
    return false;
  }
  return /gratis|grátis|\bfree\b|github|reddit|aliexpress|lista definitiva 2021|\bm3u\b|playlist|listas?\b|apk\b|daily iptv list|forum portugal/i.test(
    q,
  );
}

/** @type {{ keyword: string; path: string; priority: string; note?: string }[]} */
const PAGE_MAP = [
  ["lista iptv portugal gratis", "/blog/iptv-legal-portugal", "A"],
  ["iptv listas portugal gratis", "/blog/iptv-legal-portugal", "A"],
  ["iptv portugal lista gratis", "/blog/iptv-legal-portugal", "A"],
  ["lista de iptv portugal gratis", "/blog/iptv-legal-portugal", "A"],
  ["lista gratis iptv portugal", "/blog/iptv-legal-portugal", "A"],
  ["listas iptv m3u portugal", "/blog/iptv-legal-portugal", "A"],
  ["iptv android portugal", "/guias-instalacao/android", "A"],
  ["iptv portugal android", "/guias-instalacao/android", "A"],
  ["iptv smart tv portugal", "/guias-instalacao/smart-tv", "A"],
  ["smart tv iptv portugal", "/guias-instalacao/smart-tv", "A"],
  ["iptv smarters pro portugal", "/blog/iptv-smarters-pro-portugal", "A"],
  ["iptv smarters portugal", "/blog/iptv-smarters-pro-portugal", "A"],
  ["comprar iptv portugal", "/precos", "A"],
  ["iptv portugal preço", "/precos", "A"],
  ["assinatura iptv portugal", "/precos", "A"],
  ["iptv portugal teste", "/blog/teste-iptv-portugal", "A"],
  ["melhor iptv portugal", "/blog/melhor-iptv-portugal-2026", "A"],
  ["melhor iptv em portugal", "/blog/melhor-iptv-portugal-2026", "A"],
  ["iptv 4k portugal", "/blog/iptv-4k-portugal", "A"],
  ["iptv player portugal", "/blog/melhor-app-iptv-portugal", "A"],
  ["box iptv portugal", "/blog/iptv-box-portugal", "A"],
  ["iptv sport tv portugal", "/blog/iptv-sport-tv-portugal", "B"],
  ["sport tv iptv portugal", "/blog/iptv-sport-tv-portugal", "B"],
  ["iptv sportv portugal", "/blog/iptv-sport-tv-portugal", "B"],
  ["iptv desporto portugal", "/blog/iptv-sport-tv-portugal", "B"],
  ["canais iptv portugal", "/canais", "B"],
  ["iptv é legal em portugal", "/blog/iptv-legal-portugal", "C"],
  ["iptv portugal legal", "/blog/iptv-legal-portugal", "C"],
  ["iptv legal portugal", "/blog/iptv-legal-portugal", "C"],
  ["iptv smarters player portugal", "/blog/iptv-smarters-pro-portugal", "A"],
  ["iptv kodi portugal", "/blog/melhor-app-iptv-portugal", "A"],
  ["iptv provider portugal", "/precos", "A"],
  ["iptv providers portugal", "/precos", "A"],
  ["buy iptv portugal", "/precos", "A"],
  ["iptv canais portugal", "/canais", "B"],
  ["iptv channels portugal", "/canais", "B"],
  ["aplicações iptv", "/aplicacoes", "A"],
  ["como instalar iptv", "/aplicacoes", "A"],
  ["o que é iptv", "/o-que-e-iptv", "A"],
  ["faq iptv portugal", "/perguntas-frequentes", "A"],
  ["iptv eleven sports portugal", "/blog/iptv-sport-tv-portugal", "B"],
  ["iptv barato portugal", "/blog/iptv-portugal-preco-planos", "A"],
  ["iptv portugal", "/", "C"],
  ["portugal iptv", "/", "C"],
  ["iptv em portugal", "/", "C"],
  ["iptv in portugal", "/", "C"],
  ["best iptv service portugal", "/blog/melhor-iptv-portugal-2026", "A"],
].map(([keyword, p, priority]) => ({ keyword, path: p, priority }));

function loadKeywords() {
  const raw = JSON.parse(fs.readFileSync(path.join(root, "keywords.json"), "utf8"));
  return raw.map((r) => ({
    keyword: String(r.Keyword || "").toLowerCase().trim(),
    volume: Number(r.Volume) || 0,
    kd: Number(r["Keyword Difficulty"]) || 0,
  }));
}

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  if (!lines.length) return [];
  const split = (line) => {
    const out = [];
    let cur = "";
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        q = !q;
        continue;
      }
      if (c === "," && !q) {
        out.push(cur.trim());
        cur = "";
        continue;
      }
      cur += c;
    }
    out.push(cur.trim());
    return out;
  };
  const headers = split(lines[0]).map((h) => h.toLowerCase());
  const idx = (names) => headers.findIndex((h) => names.some((n) => h.includes(n)));
  const qi = idx(["top queries", "query", "consultas", "consulta"]);
  const cli = idx(["clicks", "cliques"]);
  const impi = idx(["impressions", "impressões", "impressoes"]);
  const posi = idx(["position", "posição", "posicao"]);
  if (qi < 0) {
    console.error("Could not find Query column. Headers:", headers.join(" | "));
    process.exit(1);
  }
  return lines.slice(1).map((line) => {
    const cols = split(line);
    return {
      query: (cols[qi] || "").toLowerCase().trim(),
      clicks: Number((cols[cli] || "0").replace("%", "").replace(",", ".")) || 0,
      impressions: Number((cols[impi] || "0").replace("%", "").replace(",", ".")) || 0,
      position: Number((cols[posi] || "0").replace(",", ".")) || 0,
    };
  });
}

function findMap(query) {
  const exact = PAGE_MAP.find((m) => m.keyword === query);
  if (exact) return exact;
  return PAGE_MAP.find((m) => query.includes(m.keyword) || m.keyword.includes(query));
}

function main() {
  const csvPath = process.argv[2];
  const keywords = loadKeywords();
  const mid = keywords.filter((k) => k.volume >= 10 && !isAvoidIntentQuery(k.keyword));

  console.log("=== PortugalIPTV SEO match (Phase 6) ===\n");
  console.log(`keywords.json: ${keywords.length} | mid-tail Vol>=10 (filtered): ${mid.length}`);
  console.log(`page map entries: ${PAGE_MAP.length}\n`);

  if (!csvPath) {
    console.log("No GSC CSV provided — showing mid-tail coverage vs page map.\n");
    const uncovered = mid
      .filter((k) => !findMap(k.keyword) && !isAvoidIntentQuery(k.keyword))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 25);
    console.log("--- Top uncovered mid-tails (consider ONE URL or H2, not 25 pages) ---");
    for (const k of uncovered) {
      console.log(`${String(k.volume).padStart(5)} | KD ${String(k.kd).padStart(2)} | ${k.keyword}`);
    }
    console.log("\nTip: export GSC Queries CSV and re-run:");
    console.log("  npm run seo:match -- ./gsc-queries.csv");
    return;
  }

  const abs = path.isAbsolute(csvPath) ? csvPath : path.join(process.cwd(), csvPath);
  if (!fs.existsSync(abs)) {
    console.error("File not found:", abs);
    process.exit(1);
  }

  const rows = parseCsv(fs.readFileSync(abs, "utf8"));
  console.log(`GSC rows: ${rows.length}\n`);

  const strike = rows
    .filter((r) => r.position >= 4 && r.position <= 15 && r.impressions > 0)
    .sort((a, b) => b.impressions - a.impressions);

  console.log("--- Strike zone (position 4–15) — upgrade content first ---");
  if (!strike.length) console.log("(none yet — normal for a new property)\n");
  for (const r of strike.slice(0, 30)) {
    const mapped = findMap(r.query);
    const kw = keywords.find((k) => k.keyword === r.query);
    console.log(
      `pos ${r.position.toFixed(1).padStart(5)} | imp ${String(r.impressions).padStart(6)} | clk ${String(r.clicks).padStart(4)} | ${r.query}`,
    );
    console.log(
      `         → ${mapped ? `${mapped.path} [${mapped.priority}]` : "NO MAP — assign or ignore"}` +
        (kw ? ` | Vol ${kw.volume}` : ""),
    );
  }

  const avoidHits = rows.filter((r) => isAvoidIntentQuery(r.query)).slice(0, 15);
  console.log("\n--- Avoid-intent queries showing in GSC (do not build lista/m3u doorways) ---");
  if (!avoidHits.length) console.log("(none)\n");
  for (const r of avoidHits) {
    console.log(`imp ${r.impressions} | ${r.query}`);
  }

  const head = rows.filter((r) =>
    ["iptv portugal", "portugal iptv", "iptv em portugal"].includes(r.query),
  );
  console.log("\n--- Head terms ---");
  for (const r of head) {
    console.log(`pos ${r.position.toFixed(1)} | imp ${r.impressions} | clk ${r.clicks} | ${r.query}`);
  }
  if (!head.length) console.log("(not in export yet)");

  console.log("\nDone.");
}

main();
