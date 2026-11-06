import Link from "next/link";
import Reveal from "@/components/channels/Reveal";
import TrialCopy from "@/components/TrialCopy";

const trustBadges = ["Teste 24 horas sob pedido", "Garantia 7 dias", "Suporte 24/7", "Pagamento seguro"];

export default function ChannelsFinalCta() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(255,255,255,0.10), transparent 65%), linear-gradient(180deg, #030303 0%, #0a0a0a 100%)",
        }}
      />
      <div className="section-shell relative">
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-white/15 bg-white/[0.04] px-6 py-12 text-center backdrop-blur-md md:px-12 md:py-16">
            <p className="label text-white/60">Comprar IPTV Portugal</p>
            <h2 className="mt-4 text-[36px] tracking-[-0.9px] text-white md:text-[48px]">
              Pronto para ver canais PT no seu ecrã?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[16px] text-slate">
              <TrialCopy fallback="Escolha um plano PortugalIPTV, configure um player no dispositivo que já tem e comece a ver televisão portuguesa, desporto e VOD. Após a compra, conta com a garantia de 7 dias.">
                Escolha um plano PortugalIPTV, configure um player no dispositivo que já tem e comece a ver televisão
                portuguesa, desporto e VOD. Pode pedir o teste de 24 horas ao suporte; após a compra, conta com a garantia
                de 7 dias.
              </TrialCopy>
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/precos" className="btn btn-solid" aria-label="Ver planos IPTV Portugal">
                Ver planos
              </Link>
              <Link href="/aplicacoes" className="btn btn-ghost" aria-label="Ver aplicações compatíveis">
                Ver aplicações
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {trustBadges.map((badge) => (
                <li key={badge} className="text-[12px] uppercase tracking-[0.35px] text-muted">
                  {badge === "Teste 24 horas sob pedido" ? (
                    <TrialCopy fallback="Ativação após pagamento">{badge}</TrialCopy>
                  ) : (
                    badge
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
