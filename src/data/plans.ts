import { getPriceForPlan, getUsdPriceForPlan } from "@/lib/plan-pricing";

export type ResolvedPlan = {
  id: string;
  label: string;
  productName: string;
  /** Official EUR price (source of truth). */
  price: number;
  /** Fixed USD amount for USD/Contra checkout; null for legacy SKUs without mapping. */
  usdPrice: number | null;
  connections: number;
};

export function resolvePlan(planId?: string | null, connectionsParam?: string | null): ResolvedPlan {
  const connections = Number(connectionsParam) === 2 ? 2 : Number(connectionsParam) === 3 ? 3 : 1;

  if (planId === "3conn" || connections === 3) {
    return {
      id: "3conn",
      label: "1 Ano",
      productName: "Plano PortugalIPTV 1 Ano · 3 Ligações",
      price: getPriceForPlan("3conn", 3),
      usdPrice: getUsdPriceForPlan("3conn", 3),
      connections: 3,
    };
  }

  const map: Record<string, string> = {
    "1m": "1 Mês",
    "1m2": "1 Mês",
    "3m": "3 Meses",
    "3m2": "3 Meses",
    "6m": "6 Meses",
    "6m2": "6 Meses",
    "1y": "1 Ano",
    "1y2": "1 Ano",
    "2y": "2 Anos",
    "2y2": "2 Anos",
  };

  const id = planId || "1y";
  const label = map[id] || map["1y"];
  const conn = (connections === 2 ? 2 : 1) as 1 | 2;

  return {
    id,
    label,
    productName: `Plano PortugalIPTV ${label}`,
    price: getPriceForPlan(id, conn),
    usdPrice: getUsdPriceForPlan(id, conn),
    connections: conn,
  };
}

export function formatMoney(amount: number) {
  return `€${Math.round(amount)}`;
}

/** Fixed USD checkout amount, e.g. `$50`. */
export function formatUsd(amount: number) {
  return `$${Math.round(amount)}`;
}

/** Secondary line shown under EUR: ≈ $50 USD at checkout */
export function formatUsdAtCheckout(amount: number) {
  return `≈ ${formatUsd(amount)} USD at checkout`;
}

export const checkoutBenefits = [
  "Canais em direto (+45.000)",
  "Filmes e séries (VOD) (+200.000 filmes · +40.000 séries)",
  "Todos os eventos PPV e desporto premium",
  "Qualidade 4K / FHD / HD",
  "Guia TV (EPG) e Catch-up",
  "Smart TV, app e box",
  "Tecnologia anti-freeze",
  "Uptime 99,9% (compromisso de disponibilidade)",
  "Xtream Codes / M3U / MAG",
  "Ativação após confirmação do pagamento",
  "Suporte 24/7",
  "VPN integrada e proteção da privacidade",
  "Canais adultos (opcional)",
  "Garantia de 7 dias",
];
