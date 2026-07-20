import { getPriceForPlan } from "@/lib/plan-pricing";

export type ResolvedPlan = {
  id: string;
  label: string;
  productName: string;
  price: number;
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
    connections: conn,
  };
}

export function formatMoney(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export const checkoutBenefits = [
  "Mais de 35.000 canais em direto",
  "Canais de Portugal, EUA, Canadá e Reino Unido",
  "Todos os eventos PPV",
  "Mais de 140.000 filmes e séries (VOD)",
  "Guia TV (EPG)",
  "99,9% de disponibilidade",
  "Qualidade 4K / FHD / HD",
  "Funciona em qualquer dispositivo",
  "Catch-Up TV",
  "Xtream Codes / M3U / MAG",
  "Aplicação de player gratuita",
  "Ativação imediata do serviço",
];
