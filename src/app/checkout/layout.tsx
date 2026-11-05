import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Pagamento",
    description: "Finalize a sua encomenda.",
    path: "/checkout",
    noIndex: true,
  }),
  // Do not send this site URL to Stripe / payment hosts in the Referer header.
  referrer: "no-referrer",
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <meta name="referrer" content="no-referrer" />
      {children}
    </>
  );
}
