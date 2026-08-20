"use client";

import Link from "next/link";
import { getWhatsAppIntl } from "@/lib/whatsapp";

function trialWhatsAppHref() {
  const message = [
    "Olá PortugalIPTV 👋",
    "",
    "Quero pedir o teste grátis de 24 horas.",
    "Dispositivo principal: (Smart TV / Fire Stick / Android / iPhone)",
  ].join("\n");
  return `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(message)}`;
}

export default function TrialBanner() {
  return (
    <div className="border-b border-line bg-surface text-center">
      <div className="section-shell flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 text-[13px] leading-snug sm:text-[14px]">
        <p className="text-slate">
          <span className="font-semibold text-white">Teste grátis de 24 horas</span>
          <span className="text-muted"> · </span>
          Valide canais e rede antes de assinar
        </p>
        <span className="hidden text-line sm:inline" aria-hidden>
          |
        </span>
        <a
          href={trialWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-white underline-offset-4 hover:underline"
        >
          Pedir teste no WhatsApp
        </a>
        <Link
          href="/blog/teste-iptv-portugal"
          className="text-slate underline-offset-4 hover:text-white hover:underline"
        >
          Como funciona
        </Link>
      </div>
    </div>
  );
}
