import Link from "next/link";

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
    href: "/apps",
    label: "Aplicações",
    detail: "Smart TV, Fire Stick, Android, iOS",
  },
  {
    href: "/precos",
    label: "Comprar / planos",
    detail: "Preço, ligações e checkout",
  },
  {
    href: "/faq",
    label: "Perguntas frequentes",
    detail: "Instalação, teste e suporte",
  },
  {
    href: "/sobre-nos",
    label: "Sobre nós",
    detail: "Como operamos o serviço",
  },
];

export default function HomeHeadAuthority() {
  return (
    <section className="border-t border-line bg-surface py-20 md:py-28" aria-labelledby="iptv-portugal-heading">
      <div className="section-shell">
        <p className="label">IPTV Portugal</p>
        <h2
          id="iptv-portugal-heading"
          className="mt-4 max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[44px]"
        >
          O serviço PortugalIPTV — como funciona na prática
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <p>
            Se procura <strong className="text-white">IPTV Portugal</strong> para o dia-a-dia, o que importa é
            simples: canais portugueses que usa, desporto sem falhas no intervalo, instalação no ecrã que já tem, e
            alguém que responda em português quando o login falha.
          </p>
          <p>
            A PortugalIPTV é um serviço pago com planos públicos, guias de instalação e suporte 24/7 — não um
            repositório de listas M3U grátis. Escolhe a duração e o número de ligações (1, 2 ou 3), confirma o catálogo
            e, se quiser validar a rede antes de assinar, pede o teste de 24 horas ao suporte.
          </p>
          <p>
            Depois do pagamento confirmado, recebe os dados de acesso, instala um player compatível e começa a ver.
            Novo no tema? Leia{" "}
            <Link href="/o-que-e-iptv" className="text-white underline-offset-4 hover:underline">
              o que é IPTV
            </Link>
            . A decidir com calma? O{" "}
            <Link href="/blog/melhor-iptv-portugal-2026" className="text-white underline-offset-4 hover:underline">
              guia do blog 2026
            </Link>{" "}
            ajuda a comparar critérios práticos; a página{" "}
            <Link href="/sobre-nos" className="text-white underline-offset-4 hover:underline">
              Sobre nós
            </Link>{" "}
            explica como operamos. O domínio portugaliptvpro.shop identifica este site — “Pro” não é afiliação a outras
            marcas IPTV Pro.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hubs.map((hub) => (
            <li key={hub.href}>
              <Link
                href={hub.href}
                className="block h-full border border-line bg-deep p-5 transition hover:border-white/25"
              >
                <span className="text-[16px] text-white">{hub.label}</span>
                <span className="mt-2 block text-[13px] text-muted">{hub.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
