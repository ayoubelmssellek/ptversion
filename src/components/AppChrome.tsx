"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrialBanner from "@/components/TrialBanner";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SHOW_24H_TRIAL } from "@/lib/features";

export default function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCheckoutFlow = pathname.startsWith("/checkout") || pathname.startsWith("/obrigado");
  const isPayExit = pathname.startsWith("/pay");

  // Blank payment handoff — no chrome, no WhatsApp, no brand.
  if (isPayExit) {
    return <>{children}</>;
  }

  if (isCheckoutFlow) {
    return (
      <>
        {children}
        <WhatsAppFloat />
      </>
    );
  }

  return (
    <>
      {/* SHOW_24H_TRIAL in src/lib/features.ts — false during paid ads */}
      {SHOW_24H_TRIAL ? <TrialBanner /> : null}
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
