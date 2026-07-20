import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Obrigado pela encomenda",
  description: "Confirmação da encomenda PortugalIPTV.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
