import Link from "next/link";
import TrialCopy from "@/components/TrialCopy";

const hubs = [
  {
    href: "/o-que-e-iptv",
    label: "O que é IPTV",
    detail: "Definição e como funciona",
  },
  {
    href: "/canais",
    label: "Canais e desporto",
    detail: "RTP, SIC, TVI, Sport TV",
  },
  {
    href: "/aplicacoes",
    label: "Aplicações",
    detail: "Smart TV, Fire Stick, Android, iOS",
  },
  {
    href: "/guias-instalacao",
    label: "Guias de instalação",
    detail: "Passo a passo por dispositivo",
  },
  {
    href: "/precos",
    label: "Comprar / planos",
    detail: "Preço, ligações e checkout",
  },
  {
    href: "/perguntas-frequentes",
    label: "Perguntas frequentes",
    detail: "Instalação, teste e suporte",
    detailFallback: "Instalação, planos e suporte",
  },
  {
    href: "/blog/melhor-iptv-portugal-2026",
    label: "Melhor IPTV Portugal 2026",
    detail: "Critérios reais antes de assinar",
  },
  {
    href: "/blog/teste-iptv-portugal",
    label: "Teste IPTV Portugal",
    detail: "24 horas sob pedido ao suporte",
    trialOnly: true,
  },
  {
    href: "/blog/iptv-sport-tv-portugal",
    label: "Sport TV IPTV Portugal",
    detail: "Desporto e favoritos no player",
  },
];

/** Compact hub strip — no long essay (deep copy lives on linked pages). */
export default function HomeHeadAuthority() {
  return (
    <section className="border-t border-line bg-surface py-16 md:py-20" aria-labelledby="iptv-portugal-hubs">
      <div className="section-shell">
        <p className="label">Explorar</p>
        <h2
          id="iptv-portugal-hubs"
          className="mt-4 max-w-3xl text-[28px] tracking-[-0.6px] text-white md:text-[36px] md:tracking-[-0.9px]"
        >
          Páginas úteis de IPTV Portugal
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-slate">
          Atalhos para o que mais importa — catálogo, instalação, planos e guias. O domínio portugaliptvpro.shop
          identifica este serviço.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {hubs.map((hub) => {
            const card = (
              <Link
                href={hub.href}
                className="block h-full border border-line bg-deep p-5 transition hover:border-white/25"
              >
                <span className="text-[16px] text-white">{hub.label}</span>
                <span className="mt-2 block text-[13px] text-muted">
                  {"detailFallback" in hub && hub.detailFallback ? (
                    <TrialCopy fallback={hub.detailFallback}>{hub.detail}</TrialCopy>
                  ) : (
                    hub.detail
                  )}
                </span>
              </Link>
            );
            return (
              <li key={hub.href}>
                {"trialOnly" in hub && hub.trialOnly ? (
                  <TrialCopy fallback={null}>{card}</TrialCopy>
                ) : (
                  card
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
