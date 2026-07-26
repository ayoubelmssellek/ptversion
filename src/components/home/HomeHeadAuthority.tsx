import Link from "next/link";

const hubs = [
  {
    href: "/subscriptions",
    label: "Comprar / planos",
    detail: "Preço, ligações e checkout",
  },
  {
    href: "/channels",
    label: "Canais e desporto",
    detail: "RTP, SIC, TVI, Sport TV",
  },
  {
    href: "/installation-guides",
    label: "Instalar",
    detail: "Smart TV, Fire Stick, Android, iOS",
  },
  {
    href: "/blog/melhor-iptv-portugal-2026",
    label: "Critérios de escolha",
    detail: "Artigo “melhor IPTV” 2026",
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
          IPTV em Portugal pensado para casas reais
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <p>
            Se procura <strong className="text-white">IPTV Portugal</strong> (ou Portugal IPTV), o que importa no
            dia-a-dia é simples: canais PT que usa, desporto sem surpresas no intervalo, instalação no ecrã que já tem,
            e alguém que responda em português quando o login falha.
          </p>
          <p>
            A PortugalIPTV é um serviço pago com planos públicos, guia de instalação e suporte — não um repositório de
            listas M3U grátis. Compare o número de ligações à sua casa, confirme o catálogo e peça o teste de 24 horas
            ao suporte se quiser validar a rede antes de assinar.
          </p>
          <p>
            A decidir entre fornecedores? O artigo principal para “melhor IPTV Portugal” está no{" "}
            <Link href="/blog/melhor-iptv-portugal-2026" className="text-white underline-offset-4 hover:underline">
              blog 2026
            </Link>
            ; para uma lista curta de verificação use o{" "}
            <Link
              href="/blog/how-to-choose-streaming-subscription-2026"
              className="text-white underline-offset-4 hover:underline"
            >
              checklist
            </Link>
            . A página{" "}
            <Link href="/why-us" className="text-white underline-offset-4 hover:underline">
              quem somos
            </Link>{" "}
            explica a operação — sem rankings. Nota de marca: o domínio portugaliptvpro.shop identifica este site —
            “Pro” aqui não é afiliação a outras marcas IPTV Pro.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
