import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "USD payment",
  description: "PortugalIPTV USD payment pages.",
  path: "/pagamento-usd",
  noIndex: true,
});

export default function PagamentoUsdLayout({ children }: { children: React.ReactNode }) {
  return children;
}
