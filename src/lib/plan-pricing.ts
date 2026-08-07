/**
 * Subscription prices in EUR (whole euros).
 *
 * Prefer Vercel / `.env` overrides (`NEXT_PUBLIC_PRICE_*` / `COMPARE_*`).
 * Code defaults below are used if an env var is missing (so the site never crashes).
 *
 * Important for Vercel:
 * - NEXT_PUBLIC_* is baked in at **build** time.
 * - After adding/changing price env vars, you must **redeploy**.
 * - Set them for Production (and Preview if you use preview deploys).
 */

function envNumber(key: string, fallback: number): number {
  const raw = process.env[key]?.trim();
  if (!raw) return fallback;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

export type PlanConfig = {
  id: string;
  label: string;
  price: number;
  compare: number;
  popular?: boolean;
  highlight?: boolean;
  badge?: string;
};

/** Builds 1-connection and 2-connection plan lists from env (with code defaults). */
export function getPlans(): { one: PlanConfig[]; two: PlanConfig[] } {
  return {
    one: [
      {
        id: "1m",
        label: "1 Mês",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_1M", 12),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_1M", 19),
        popular: true,
      },
      {
        id: "3m",
        label: "3 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_3M", 29),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_3M", 39),
      },
      {
        id: "6m",
        label: "6 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_6M", 35),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_6M", 49),
      },
      {
        id: "1y",
        label: "1 Ano",
        badge: "Melhor valor — 1 mês grátis",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_1Y", 59),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_1Y", 79),
        highlight: true,
      },
    ],
    two: [
      {
        id: "1m2",
        label: "1 Mês",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_1M", 19),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_1M", 29),
        popular: true,
      },
      {
        id: "3m2",
        label: "3 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_3M", 39),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_3M", 55),
      },
      {
        id: "6m2",
        label: "6 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_6M", 59),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_6M", 79),
      },
      {
        id: "1y2",
        label: "1 Ano",
        badge: "Melhor valor — 1 mês grátis",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_1Y", 89),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_1Y", 119),
        highlight: true,
      },
    ],
  };
}

export function getFamilyPlanPrice(): number {
  return envNumber("NEXT_PUBLIC_PRICE_3CONN_1Y", 104);
}

export function getFamilyPlanCompare(): number {
  return envNumber("NEXT_PUBLIC_COMPARE_3CONN_1Y", 157);
}

/** Price lookup for checkout / thank-you (`resolvePlan`). */
export function getPriceForPlan(planKey: string, connections: 1 | 2 | 3): number {
  if (connections === 3 || planKey === "3conn") {
    return getFamilyPlanPrice();
  }

  const duration = normalizeDuration(planKey);
  const conn = connections === 2 ? "2CONN" : "1CONN";
  const defaults: Record<string, { one: number; two: number }> = {
    "1M": { one: 12, two: 19 },
    "3M": { one: 29, two: 39 },
    "6M": { one: 35, two: 59 },
    "1Y": { one: 59, two: 89 },
    "2Y": { one: 104, two: 148 },
  };
  const fallback = defaults[duration] ?? defaults["1Y"];
  return envNumber(
    `NEXT_PUBLIC_PRICE_${conn}_${duration}`,
    connections === 2 ? fallback.two : fallback.one,
  );
}

function normalizeDuration(planId: string): string {
  const id = planId.replace(/2$/, "");
  if (id === "1m" || id === "1m2") return "1M";
  if (id === "3m" || id === "3m2") return "3M";
  if (id === "6m" || id === "6m2") return "6M";
  if (id === "1y" || id === "1y2") return "1Y";
  if (id === "2y" || id === "2y2") return "2Y";
  return "1Y";
}
