import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import MetaPixel from "@/components/MetaPixel";
import RelatedContent from "@/components/RelatedContent";
import {
  checkoutHrefForPack,
  getPack,
  packIncludes,
  siblingPacks,
  type PackSlug,
} from "@/data/packs";
import { site } from "@/data/content";
import { formatRatingLabel, getReviewStats } from "@/data/reviews";
import TrialPromo from "@/components/TrialPromo";
import { faqJsonLd, packProductJsonLd } from "@/lib/seo";
import { SHOW_24H_TRIAL } from "@/lib/features";
import { buildContactWhatsAppUrl, getWhatsAppIntl } from "@/lib/whatsapp";

/** Visible copy may wrap “Política de Reembolso”; schema keeps the plain strings. */
function withRefundPolicyLink(text: string) {
  const marker = "Política de Reembolso";
  const index = text.indexOf(marker);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
        {marker}
      </Link>
      {text.slice(index + marker.length)}
    </>
  );
}

export default function PackLanding({ slug }: { slug: PackSlug }) {
  const pack = getPack(slug);
  const price = pack.getPrice();
  const compare = pack.getCompare();
  const checkout = checkoutHrefForPack(pack);
  const wa = `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(
    `Olá PortugalIPTV — quero o ${pack.name} IPTV Portugal (€${price}, ${pack.connections} ${
      pack.connections > 1 ? "ligações" : "ligação"
    }).`,
  )}`;
  const siblings = siblingPacks(slug);
  const reviewStats = getReviewStats();

  const crumbs = [
    { name: "Início", path: "/" },
    { name: "Preços", path: "/precos" },
    { name: pack.name, path: pack.path },
  ];

  return (
    <>
      <MetaPixel />
      <JsonLd
        data={[
          packProductJsonLd({
            path: pack.path,
            planId: pack.planId,
            name: pack.name,
            description: pack.seoDescription,
            price,
            connections: pack.connections,
            durationLabel: pack.durationLabel,
          }),
          faqJsonLd(pack.faqs),
        ]}
      />

      <div className="section-shell py-16 md:py-24">
        <Breadcrumbs items={crumbs} />

        <p className="label mt-8">{pack.eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
          {pack.h1}
        </h1>

        <div className="mt-6 flex flex-wrap items-baseline gap-3">
          <span className="text-[40px] tracking-[-1px] text-white">€{price}</span>
          {compare != null ? (
            <span className="text-[16px] text-muted line-through">€{compare}</span>
          ) : null}
          <span className="text-[14px] text-muted">{pack.pricePeriodLabel}</span>
        </div>
        <p className="mt-2 text-[14px] text-slate">
          ≈ €{pack.monthlyApprox()}/mês · {pack.connections} ligaç
          {pack.connections > 1 ? "ões" : "ão"} · pagamento único
          {reviewStats.reviewCount > 0 ? (
            <>
              {" "}
              ·{" "}
              <Link href="/avaliacoes" className="text-slate hover:text-white">
                {formatRatingLabel(reviewStats)}
              </Link>
            </>
          ) : null}
        </p>

        <p className="mt-6 max-w-2xl text-[16px] leading-[1.55] text-slate">{pack.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={checkout} className="btn btn-solid" aria-label={`Encomendar ${pack.name}`}>
            Encomendar este plano
          </Link>
          <TrialPromo>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Pedir teste 24h (WhatsApp)
            </a>
          </TrialPromo>
          {!SHOW_24H_TRIAL ? (
            <a
              href={buildContactWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              WhatsApp (info)
            </a>
          ) : null}
          <Link href="/precos" className="btn btn-ghost">
            Ver todos os preços
          </Link>
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-[24px] text-white">O que inclui o {pack.name}</h2>
          <p className="mt-3 text-[15px] text-slate">
            Inclusões iguais às dos restantes planos pagos PortugalIPTV — a diferença deste pack é{" "}
            <strong className="text-white">
              {pack.durationLabel} · {pack.connections} ligaç
              {pack.connections > 1 ? "ões" : "ão"}
            </strong>
            .
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {packIncludes.map((item) => (
              <li key={item} className="text-[14px] text-slate">
                <span className="mr-2 text-white">—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 max-w-3xl space-y-4">
          <h2 className="text-[24px] text-white">Para quem é este plano</h2>
          <p className="text-[15px] leading-[1.6] text-slate">{pack.forWhom}</p>
          <ul className="space-y-2">
            {pack.valuePoints.map((point) => (
              <li key={point} className="text-[14px] text-slate">
                <span className="mr-2 text-white">—</span>
                {withRefundPolicyLink(point)}
              </li>
            ))}
          </ul>
        </section>

        {pack.depthSections?.map((section) => (
          <section key={section.title} className="mt-14 max-w-3xl space-y-3">
            <h2 className="text-[24px] text-white">{section.title}</h2>
            <p className="text-[15px] leading-[1.6] text-slate">{section.body}</p>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="mb-6 text-[24px] text-white">Perguntas sobre o {pack.name}</h2>
          <FAQ items={pack.faqs} />
        </section>

        <section className="mt-16">
          <h2 className="text-[24px] text-white">Outros planos</h2>
          <p className="mt-3 max-w-2xl text-[15px] text-slate">
            Compare packs irmãos ou abra a{" "}
            <Link href="/precos" className="text-white underline-offset-4 hover:underline">
              grelha completa de preços
            </Link>{" "}
            (mensal, 6 meses e restantes combinações).
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {siblings.map((sib) => (
              <li key={sib.slug}>
                <Link
                  href={sib.path}
                  className="block h-full border border-line bg-deep p-5 transition hover:border-white/25"
                >
                  <span className="text-[16px] text-white">{sib.name}</span>
                  <span className="mt-2 block text-[14px] text-muted">
                    €{sib.getPrice()}
                    {sib.pricePeriodLabel} · {sib.connections} ligaç
                    {sib.connections > 1 ? "ões" : "ão"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <RelatedContent
          title="Antes ou depois da compra"
          links={[
            {
              href: "/precos",
              label: "Todos os preços e ligações",
              description: "Hub comercial — compare a matriz completa.",
            },
            {
              href: "/aplicacoes",
              label: "Aplicações e dispositivos",
              description: "Smart TV, Android, Fire Stick, iOS.",
            },
            {
              href: "/canais",
              label: "Canais e desporto",
              description: "Confirme o catálogo PT.",
            },
            {
              href: "/perguntas-frequentes",
              label: "Perguntas frequentes",
              description: "Instalação, pagamento e suporte.",
            },
            {
              href: "/guias-instalacao",
              label: "Guias de instalação",
              description: "Passo a passo por dispositivo após a compra.",
            },
            {
              href: "/politica-de-reembolso",
              label: "Política de Reembolso",
              description: "Termos da garantia de 7 dias.",
            },
            {
              href: "/blog/teste-iptv-portugal",
              label: "Como funciona o teste de 24h",
              description: "Pedido ao suporte — não é IPTV grátis ilimitado.",
            },
            {
              href: "/pack-trimestral",
              label: "Pack Trimestral IPTV",
              description: "3 meses · 1 ligação — compromisso curto.",
            },
            {
              href: "/pack-premium",
              label: "Pack Premium IPTV",
              description: "1 ano · 2 ligações — sala + outro ecrã.",
            },
          ].filter((link) => link.href !== pack.path)}
        />

        <div className="mt-16 flex flex-col justify-between gap-6 border border-line bg-surface px-6 py-8 md:flex-row md:items-center md:px-10">
          <div>
            <h2 className="text-[24px] text-white md:text-[28px]">Pronto para o {pack.name}?</h2>
            <p className="mt-2 max-w-xl text-[14px] text-slate">
              €{price}
              {pack.pricePeriodLabel} · contacte {site.email} se precisar de ajuda no checkout.
            </p>
          </div>
          <Link href={checkout} className="btn btn-solid shrink-0" aria-label={`Encomendar ${pack.name}`}>
            Ir para o pagamento
          </Link>
        </div>
      </div>
    </>
  );
}
