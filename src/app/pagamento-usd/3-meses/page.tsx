import type { Metadata } from "next";
import PagamentoUsdLanding from "@/components/pagamento-usd/PagamentoUsdLanding";
import { getPagamentoUsdPlan } from "@/data/pagamento-usd";
import { buildMetadata } from "@/lib/seo";

const plan = getPagamentoUsdPlan("3-meses");

export const metadata: Metadata = buildMetadata({
  title: plan.seoTitle,
  description: plan.seoDescription,
  path: plan.path,
  noIndex: true,
});

export default function PagamentoUsd3MesesPage() {
  return <PagamentoUsdLanding slug="3-meses" />;
}
