import type { Metadata } from "next";
import PagamentoUsdLanding from "@/components/pagamento-usd/PagamentoUsdLanding";
import { getPagamentoUsdPlan } from "@/data/pagamento-usd";
import { buildMetadata } from "@/lib/seo";

const plan = getPagamentoUsdPlan("1-mes");

export const metadata: Metadata = buildMetadata({
  title: plan.seoTitle,
  description: plan.seoDescription,
  path: plan.path,
  noIndex: true,
});

export default function PagamentoUsd1MesPage() {
  return <PagamentoUsdLanding slug="1-mes" />;
}
