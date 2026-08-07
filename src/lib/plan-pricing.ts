/**
 * Subscription prices in EUR (whole euros) — controlled ONLY via env.
 *
 * Set in `frontend/.env` locally, or Vercel → Environment Variables in production.
 * NEXT_PUBLIC_* values are baked at build time — change vars, then restart/redeploy.
 *
 * Required keys:
 *   NEXT_PUBLIC_PRICE_1CONN_{1M|3M|6M|1Y}
 *   NEXT_PUBLIC_COMPARE_1CONN_{1M|3M|6M|1Y}
 *   NEXT_PUBLIC_PRICE_2CONN_{1M|3M|6M|1Y}
 *   NEXT_PUBLIC_COMPARE_2CONN_{1M|3M|6M|1Y}
 *   NEXT_PUBLIC_PRICE_3CONN_1Y
 *   NEXT_PUBLIC_COMPARE_3CONN_1Y
 */

function requiredEnvNumber(key: string): number {
  const raw = process.env[key]?.trim();
  if (!raw) {
    throw new Error(
      `Missing required price env: ${key}. Set it in frontend/.env (local) or Vercel Environment Variables (production), then restart/redeploy.`,
    );
  }
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`Invalid price env ${key}="${raw}" — must be a non-negative number.`);
  }
  return value;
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

/** Builds 1-connection and 2-connection plan lists from env only. */
export function getPlans(): { one: PlanConfig[]; two: PlanConfig[] } {
  return {
    one: [
      {
        id: "1m",
        label: "1 Mês",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_1CONN_1M"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_1CONN_1M"),
        popular: true,
      },
      {
        id: "3m",
        label: "3 Meses",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_1CONN_3M"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_1CONN_3M"),
      },
      {
        id: "6m",
        label: "6 Meses",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_1CONN_6M"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_1CONN_6M"),
      },
      {
        id: "1y",
        label: "1 Ano",
        badge: "Melhor valor — 1 mês grátis",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_1CONN_1Y"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_1CONN_1Y"),
        highlight: true,
      },
    ],
    two: [
      {
        id: "1m2",
        label: "1 Mês",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_2CONN_1M"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_2CONN_1M"),
        popular: true,
      },
      {
        id: "3m2",
        label: "3 Meses",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_2CONN_3M"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_2CONN_3M"),
      },
      {
        id: "6m2",
        label: "6 Meses",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_2CONN_6M"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_2CONN_6M"),
      },
      {
        id: "1y2",
        label: "1 Ano",
        badge: "Melhor valor — 1 mês grátis",
        price: requiredEnvNumber("NEXT_PUBLIC_PRICE_2CONN_1Y"),
        compare: requiredEnvNumber("NEXT_PUBLIC_COMPARE_2CONN_1Y"),
        highlight: true,
      },
    ],
  };
}

export function getFamilyPlanPrice(): number {
  return requiredEnvNumber("NEXT_PUBLIC_PRICE_3CONN_1Y");
}

export function getFamilyPlanCompare(): number {
  return requiredEnvNumber("NEXT_PUBLIC_COMPARE_3CONN_1Y");
}

/** Price lookup for checkout / thank-you (`resolvePlan`). */
export function getPriceForPlan(planKey: string, connections: 1 | 2 | 3): number {
  if (connections === 3 || planKey === "3conn") {
    return getFamilyPlanPrice();
  }

  const duration = normalizeDuration(planKey);
  const conn = connections === 2 ? "2CONN" : "1CONN";
  return requiredEnvNumber(`NEXT_PUBLIC_PRICE_${conn}_${duration}`);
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
