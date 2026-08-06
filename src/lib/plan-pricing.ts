/**
 * Subscription prices — controlled via Vercel / Next.js env.
 *
 * Set these in Vercel → Project → Settings → Environment Variables, then redeploy.
 * All NEXT_PUBLIC_* values are available to the client Pricing UI.
 *
 * Example:
 *   NEXT_PUBLIC_PRICE_1CONN_1M=15
 *   NEXT_PUBLIC_COMPARE_1CONN_1M=25
 *   NEXT_PUBLIC_WHATSAPP_INTL=212637558780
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
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_1M", 15),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_1M", 25),
        popular: true,
      },
      {
        id: "3m",
        label: "3 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_3M", 35.99),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_3M", 50),
      },
      {
        id: "6m",
        label: "6 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_6M", 40),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_6M", 70),
      },
      {
        id: "1y",
        label: "1 Ano",
        badge: "Melhor valor — 1 mês grátis",
        price: envNumber("NEXT_PUBLIC_PRICE_1CONN_1Y", 70),
        compare: envNumber("NEXT_PUBLIC_COMPARE_1CONN_1Y", 100),
        highlight: true,
      },
    ],
    two: [
      {
        id: "1m2",
        label: "1 Mês",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_1M", 25),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_1M", 40),
        popular: true,
      },
      {
        id: "3m2",
        label: "3 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_3M", 49.99),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_3M", 70),
      },
      {
        id: "6m2",
        label: "6 Meses",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_6M", 65),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_6M", 100),
      },
      {
        id: "1y2",
        label: "1 Ano",
        badge: "Melhor valor — 1 mês grátis",
        price: envNumber("NEXT_PUBLIC_PRICE_2CONN_1Y", 99),
        compare: envNumber("NEXT_PUBLIC_COMPARE_2CONN_1Y", 140),
        highlight: true,
      },
    ],
  };
}

export function getFamilyPlanPrice(): number {
  return envNumber("NEXT_PUBLIC_PRICE_3CONN_1Y", 120);
}

export function getFamilyPlanCompare(): number {
  return envNumber("NEXT_PUBLIC_COMPARE_3CONN_1Y", 180);
}

/** Price lookup for checkout / thank-you (`resolvePlan`). */
export function getPriceForPlan(planKey: string, connections: 1 | 2 | 3): number {
  if (connections === 3 || planKey === "3conn") {
    return getFamilyPlanPrice();
  }

  const duration = normalizeDuration(planKey);
  const conn = connections === 2 ? "2CONN" : "1CONN";
  const defaults: Record<string, { one: number; two: number }> = {
    "1M": { one: 15, two: 25 },
    "3M": { one: 35.99, two: 49.99 },
    "6M": { one: 40, two: 65 },
    "1Y": { one: 70, two: 99 },
    "2Y": { one: 120, two: 170 },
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
