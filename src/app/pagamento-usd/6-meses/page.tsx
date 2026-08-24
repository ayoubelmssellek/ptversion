import type { Metadata } from "next";
import PagamentoUsdLanding from "@/components/pagamento-usd/PagamentoUsdLanding";
import { getPagamentoUsdPlan } from "@/data/pagamento-usd";
import { buildMetadata } from "@/lib/seo";

const plan = getPagamentoUsdPlan("6-meses");

export const metadata: Metadata = buildMetadata({
  title: plan.seoTitle,
  description: plan.seoDescription,
  path: plan.path,
  noIndex: true,
});

export default function PagamentoUsd6MesesPage() {
  return <PagamentoUsdLanding slug="6-meses" />;
}
