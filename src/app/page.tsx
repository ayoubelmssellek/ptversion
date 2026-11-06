import Image from "next/image";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import Pricing from "@/components/Pricing";
import RelatedContent from "@/components/RelatedContent";
import ChannelsShowcase from "@/components/home/ChannelsShowcase";
import ClientReviews from "@/components/home/ClientReviews";
import HomeHeadAuthority from "@/components/home/HomeHeadAuthority";
import {
  homeDeviceExpectations,
  homeFaqs,
} from "@/data/home-content";
import { posts } from "@/data/blog";
import { packList } from "@/data/packs";
import { channelLogos, entertainmentBrands, paymentMethods, posterImages } from "@/data/media";
import SeoTrialText from "@/components/SeoTrialText";
import TrialCopy from "@/components/TrialCopy";
import TrialPromo from "@/components/TrialPromo";
import { SHOW_24H_TRIAL } from "@/lib/features";
import { buildMetadata, faqJsonLd, siteConfig } from "@/lib/seo";
import heroImage from "@/assets/images/iptv-portugal-familia-smart-tv-sala.jpeg";

export const metadata = buildMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  path: "/",
});

const featuredPosts = (
  [
    "melhor-iptv-portugal-2026",
    "teste-iptv-portugal",
    "iptv-smarters-pro-portugal",
    "iptv-sport-tv-portugal",
  ]
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is (typeof posts)[number] => Boolean(p))
);

/** Visible FAQ during ads — no “24 horas”; full answers stay in JSON-LD for Google. */
const homeFaqsVisible = SHOW_24H_TRIAL
  ? homeFaqs
  : homeFaqs.map((faq) =>
      faq.q.includes("teste ou garantia")
        ? {
            ...faq,
            q: "Existe garantia após a compra?",
            a: "Após a compra aplica-se a garantia de 7 dias nos termos da Política de Reembolso.",
          }
        : faq,
    );

export default function HomePage() {
  return (
    <>
      <SeoTrialText />
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* 1) Hero — full-bleed photo, text left (matches placement reference) */}
      <section
        className="relative isolate overflow-hidden bg-black"
        style={{ height: "calc(100svh - var(--site-header-h))" }}
      >
        <Image
          src={heroImage}
          alt="IPTV Portugal família na Smart TV — PortugalIPTV com canais PT, desporto e VOD"
          title="IPTV Portugal — família a ver TV com PortugalIPTV"
          fill
          priority
          quality={92}
          className="object-cover object-[68%_42%] sm:object-[72%_40%] lg:object-[75%_38%]"
          sizes="100vw"
        />
        {/* Left readability only — photo stays clear on the right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent md:from-black/95 md:via-black/55 md:to-transparent lg:via-black/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25"
          aria-hidden="true"
        />

        <div className="section-shell relative flex h-full items-center py-6">
          <div className="w-full max-w-[36rem] lg:max-w-[38rem]">
            <p className="animate-rise-y label flex items-center gap-3">
              <span className="inline-block h-0.5 w-8 bg-pt-green-bright" aria-hidden="true" />
              PortugalIPTV
            </p>
            <h1 className="animate-rise-y-delay-1 mt-4 text-[32px] leading-[1.05] tracking-[-1px] text-white sm:text-[40px] md:text-[46px] lg:text-[52px]">
              IPTV Portugal — canais PT, desporto e VOD
            </h1>
            <p className="animate-rise-y-delay-1 mt-3 max-w-lg text-[16px] leading-[1.35] tracking-[-0.2px] text-white/90 sm:text-[18px] md:text-[20px]">
              Assinatura IPTV Portugal para Smart TV, Android e Fire Stick, com Sport TV no catálogo e suporte em
              português.
            </p>
            <p className="animate-rise-y-delay-2 mt-4 max-w-md text-[14px] leading-[1.45] text-slate md:text-[15px]">
              <TrialCopy fallback="Veja o preço IPTV Portugal, escolha 1 a 3 ligações e ative o plano com suporte em português.">
                Veja o preço IPTV Portugal, escolha 1 a 3 ligações e peça o teste IPTV Portugal de 24 horas antes de
                comprar.
              </TrialCopy>
            </p>
            <div className="animate-rise-y-delay-2 mt-6 flex flex-wrap gap-3">
              <Link href="/precos" className="btn btn-solid" aria-label="Ver preços IPTV Portugal">
                Ver preços IPTV Portugal
              </Link>
              <TrialPromo>
                <Link
                  href="/blog/teste-iptv-portugal"
                  className="btn btn-ghost"
                  aria-label="Como funciona o teste IPTV Portugal"
                >
                  Teste IPTV Portugal 24h
                </Link>
              </TrialPromo>
            </div>
            <p className="mt-4 text-[12px] text-muted md:text-[13px]">
              Garantia 7 dias · ativação após pagamento · instalação guiada
            </p>
          </div>
        </div>
      </section>

      {/* 2) O que inclui */}
      <section className="border-t border-line bg-surface py-16 md:py-20" aria-labelledby="o-que-inclui-heading">
        <div className="section-shell">
          <p className="label">O serviço</p>
          <h2
            id="o-que-inclui-heading"
            className="mt-4 max-w-3xl text-[32px] tracking-[-0.8px] text-white md:text-[40px]"
          >
            O que inclui a PortugalIPTV
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-slate">
            Canais em direto, VOD, ligações e suporte — o essencial antes de comparar planos em{" "}
            <Link href="/precos" className="text-white underline-offset-4 hover:underline">
              Preços
            </Link>
            .
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "+45.000 canais em direto",
                body: "Canais portugueses, desporto e opções internacionais no mesmo plano.",
              },
              {
                title: "Filmes e séries (VOD)",
                body: "Biblioteca sob pedido além dos canais em direto — detalhe em Canais.",
              },
              {
                title: "1, 2 ou 3 ligações",
                body: "Escolha quantos ecrãs pode usar em simultâneo.",
              },
              {
                title: "Suporte 24/7",
                body: "Ajuda em português por email e WhatsApp.",
              },
              {
                title: "Disponibilidade 99,9%",
                body: "Compromisso de serviço; a fluidez também depende da sua rede.",
              },
              {
                title: "Teste 24h · garantia 7 dias",
                body: "Valide antes de pagar; após compra aplica-se a Política de Reembolso.",
                fallbackTitle: "Garantia 7 dias",
                fallbackBody: "Após a compra aplica-se a Política de Reembolso nos termos publicados.",
              },
            ].map((item) => (
              <li key={item.title} className="border-t border-line pt-5">
                {"fallbackTitle" in item && item.fallbackTitle ? (
                  <>
                    <h3 className="text-[18px] text-white md:text-[20px]">
                      <TrialCopy fallback={item.fallbackTitle}>{item.title}</TrialCopy>
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.5] text-slate">
                      <TrialCopy fallback={item.fallbackBody}>{item.body}</TrialCopy>
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-[18px] text-white md:text-[20px]">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-[1.5] text-slate">{item.body}</p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3) Pricing first (was too late) */}
      <section className="section-shell py-16 md:py-24">
        <Pricing />
      </section>

      <ClientReviews />

      <section className="section-shell pb-12 md:pb-16" aria-labelledby="home-packs-heading">
        <p className="label">Packs em destaque</p>
        <h2
          id="home-packs-heading"
          className="mt-4 max-w-3xl text-[28px] tracking-[-0.6px] text-white md:text-[36px]"
        >
          Quatro planos com página própria
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {packList.map((pack) => {
            const price = pack.getPrice();
            const isTopSeller = pack.slug === "basico";
            return (
              <li key={pack.path}>
                <Link
                  href={pack.path}
                  className={`relative block h-full border bg-deep p-5 pt-7 transition hover:border-white/25 ${
                    isTopSeller ? "border-pt-red/50" : "border-line"
                  }`}
                >
                  {isTopSeller ? (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-pt-red px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-white">
                      Mais vendido
                    </span>
                  ) : null}
                  <h3 className="text-[18px] text-white">{pack.shortName}</h3>
                  <p className="mt-2 text-[13px] text-muted">
                    {pack.durationLabel} · {pack.connections}{" "}
                    {pack.connections === 1 ? "ligação" : "ligações"}
                  </p>
                  <p className="mt-4 text-[22px] tracking-[-0.4px] text-white">
                    €{price}
                    <span className="ml-1 text-[13px] font-normal text-slate">{pack.pricePeriodLabel}</span>
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-[14px] text-slate">
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Ver todos os planos
          </Link>
        </p>
      </section>

      <section className="section-shell pb-16 md:pb-20">
        <p className="label text-center">Pagamentos</p>
        <ul
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
          aria-label="Métodos de pagamento"
        >
          {paymentMethods.map((method) => (
            <li key={method.entity} className="relative h-9 w-[72px] sm:h-10 sm:w-20">
              <Image
                src={method.src}
                alt={method.alt}
                title={method.title}
                fill
                className="object-contain"
                sizes="80px"
              />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-[13px] text-muted">
          Cartões e carteiras digitais · acesso após confirmação do pagamento
        </p>
      </section>

      {/* 4) One canais / desporto block */}
      <ChannelsShowcase channels={channelLogos} />

      {/* On demand / VOD */}
      <section className="border-t border-line py-20 md:py-28" aria-labelledby="vod-heading">
        <div className="section-shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">On demand</p>
              <h2
                id="vod-heading"
                className="mt-4 max-w-2xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
              >
                Filmes e séries para ver quando quiser
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-slate">
                VOD no mesmo serviço dos canais em direto: mais de 200.000 filmes e mais de 40.000 séries. Ideal para
                noites sem grelha fixa — comece a ver após a ativação.
              </p>
            </div>
            <Link href="/canais" className="btn btn-ghost">
              Ver canais
            </Link>
          </div>
          <div
            className="relative mt-2 h-[176px] w-full max-w-full overflow-hidden sm:h-[197px] md:h-[224px]"
            role="region"
            aria-label="Catálogo VOD — filmes e séries em destaque"
          >
            <div className="animate-vod-marquee absolute top-0 left-0 flex w-max gap-3 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              {[...posterImages.slice(0, 10), ...posterImages.slice(0, 10)].map((poster, index) => {
                const isDuplicate = index >= 10;
                return (
                  <Image
                    key={`${poster.entity}-${index}`}
                    src={poster.src}
                    alt={isDuplicate ? "" : poster.alt}
                    title={isDuplicate ? undefined : poster.title}
                    width={168}
                    height={224}
                    className="img-frame h-[176px] w-[132px] shrink-0 object-cover sm:h-[197px] sm:w-[148px] md:h-[224px] md:w-[168px]"
                    sizes="168px"
                    quality={75}
                    draggable={false}
                    aria-hidden={isDuplicate || undefined}
                  />
                );
              })}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            {entertainmentBrands.map((brand) => (
              <div key={brand.entity} className="relative h-10 w-20">
                <Image
                  src={brand.src}
                  alt={brand.alt}
                  title={brand.title}
                  fill
                  className="object-contain"
                  sizes="80px"
                />
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[13px] text-muted">
            Catálogo atualizado regularmente — filmes e séries sob pedido no plano
          </p>
        </div>
      </section>

      {/* 5) Devices */}
      <section className="section-shell py-16 md:py-20" aria-labelledby="devices-heading">
        <p className="label">Compatibilidade</p>
        <h2
          id="devices-heading"
          className="mt-4 max-w-2xl text-[32px] tracking-[-0.8px] text-white md:text-[40px]"
        >
          Funciona nos dispositivos que já tem
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.5] text-slate">
          Smart TV, Fire Stick, Android, iOS, MAG ou PC — instale um player e introduza as credenciais após o
          pagamento.
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {homeDeviceExpectations.map((device) => (
            <div key={device.title}>
              <h3 className="text-[18px] text-white md:text-[20px]">{device.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-slate">{device.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/aplicacoes" className="btn btn-ghost">
            Aplicações
          </Link>
          <Link href="/guias-instalacao" className="btn btn-ghost">
            Guias de instalação
          </Link>
        </div>
      </section>

      {/* 6) Teste + garantia — users see garantia; trial column stays in HTML for Google */}
      <section className="section-shell pb-16 md:pb-20" aria-labelledby="garantia-heading">
        <div className="border border-line bg-surface px-6 py-10 md:px-10 md:py-12">
          <p className="label">
            <TrialCopy fallback="Depois da compra">Antes e depois da compra</TrialCopy>
          </p>
          <h2
            id="garantia-heading"
            className="mt-4 max-w-2xl text-[28px] tracking-[-0.6px] text-white md:text-[36px]"
          >
            <TrialCopy fallback="Garantia de 7 dias">Teste de 24 horas e garantia de 7 dias</TrialCopy>
          </h2>
          <div className={`mt-6 grid gap-8 ${SHOW_24H_TRIAL ? "md:grid-cols-2" : ""}`}>
            <TrialCopy
              fallback={
                <div>
                  <h3 className="text-[18px] text-white">Garantia de 7 dias</h3>
                  <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                    Após a compra, nos termos da{" "}
                    <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
                      Política de Reembolso
                    </Link>
                    .
                  </p>
                </div>
              }
            >
              <>
                <div>
                  <h3 className="text-[18px] text-white">Teste de 24 horas</h3>
                  <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                    Peça ao suporte um teste antes de pagar — valide dispositivo e rede.{" "}
                    <Link href="/blog/teste-iptv-portugal" className="text-white underline-offset-4 hover:underline">
                      Como pedir o teste
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="text-[18px] text-white">Garantia de 7 dias</h3>
                  <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                    Após a compra, nos termos da{" "}
                    <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
                      Política de Reembolso
                    </Link>
                    .
                  </p>
                </div>
              </>
            </TrialCopy>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/perguntas-frequentes" className="btn btn-ghost">
              Perguntas frequentes
            </Link>
          </div>
        </div>
      </section>

      {/* 7) Compact hubs */}
      <HomeHeadAuthority />

      {/* 8) FAQ */}
      <section id="faq" className="section-shell py-16 md:py-20">
        <p className="label mb-4">Suporte</p>
        <h2 className="mb-8 text-[32px] tracking-[-0.8px] text-white md:text-[40px]">Perguntas frequentes</h2>
        <FAQ items={homeFaqsVisible} />
        <p className="mt-8 text-[14px] text-slate">
          Mais respostas no{" "}
          <Link href="/perguntas-frequentes" className="text-white hover:underline">
            FAQ completo
          </Link>
          .
        </p>
      </section>

      {/* 9) Como começar (short) */}
      <section className="border-t border-line bg-deep py-16 md:py-20" aria-labelledby="como-comecar-heading">
        <div className="section-shell">
          <p className="label">Passo a passo</p>
          <h2
            id="como-comecar-heading"
            className="mt-4 text-[28px] text-white md:text-[36px] md:tracking-[-0.9px]"
          >
            Como começar
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Escolher o plano", b: "Duração e 1–3 ligações em Preços." },
              { t: "Pagar", b: "Checkout no site — pagamento único." },
              { t: "Receber acesso", b: "Credenciais após confirmação." },
              { t: "Instalar e ver", b: "Player + Xtream; guias se precisar." },
            ].map((step, i) => (
              <li key={step.t} className="border-t border-line pt-4">
                <span className="micro text-white">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[16px] text-white">{step.t}</h3>
                <p className="mt-2 text-[13px] leading-[1.45] text-slate">{step.b}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/guias-instalacao" className="btn btn-ghost">
              Guias de instalação
            </Link>
          </div>
        </div>
      </section>

      {/* 10) Blog + links + CTA */}
      <section className="section-shell py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="label">Guias</p>
            <h2 className="mt-4 text-[32px] tracking-[-0.8px] text-white md:text-[40px]">Artigos úteis</h2>
          </div>
          <Link href="/blog" className="text-[14px] text-slate hover:text-white">
            Ver blog
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredPosts.map((post) => {
            const card = (
              <Link href={`/blog/${post.slug}`} className="group">
                <div className="img-frame relative aspect-[16/10]">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt}
                    title={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    sizes="25vw"
                  />
                </div>
                <h3 className="mt-4 text-[18px] leading-[1.15] text-white group-hover:text-slate md:text-[20px]">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[13px] text-mid">{post.excerpt}</p>
              </Link>
            );
            return (
              <div key={post.slug}>
                {post.slug === "teste-iptv-portugal" ? (
                  <TrialCopy fallback={null}>{card}</TrialCopy>
                ) : (
                  card
                )}
              </div>
            );
          })}
        </div>
        <RelatedContent
          title="Páginas importantes"
          links={[
            {
              href: "/o-que-e-iptv",
              label: "O que é IPTV",
              description: "Definição e como funciona.",
            },
            {
              href: "/canais",
              label: "Canais IPTV Portugal",
              description: "Catálogo PT e desporto.",
            },
            {
              href: "/aplicacoes",
              label: "Aplicações IPTV",
              description: "Dispositivos e instalação.",
            },
            {
              href: "/precos",
              label: "Comprar IPTV Portugal",
              description: "Planos, preço e ligações.",
            },
            {
              href: "/perguntas-frequentes",
              label: "Perguntas frequentes",
              description: "Respostas de suporte.",
            },
            {
              href: "/blog/melhor-iptv-portugal-2026",
              label: "Melhor IPTV Portugal 2026",
              description: "Checklist antes de assinar.",
            },
            {
              href: "/blog/iptv-vs-tv-cabo-portugal",
              label: "IPTV vs TV cabo",
              description: "Comparação completa no blog.",
            },
            {
              href: "/blog/glossario-iptv-portugal",
              label: "Glossário IPTV",
              description: "EPG, VOD, Xtream, M3U.",
            },
          ]}
        />

        <div className="mt-16 border border-line bg-deep px-6 py-10 text-center md:px-10">
          <h2 className="text-[28px] tracking-[-0.6px] text-white md:text-[36px]">Pronto para começar?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.55] text-slate">
            <TrialCopy fallback="Compare os planos e conte com a garantia de 7 dias após a compra.">
              Compare os planos, peça o teste de 24 horas se quiser validar a rede, e conte com a garantia de 7 dias.
            </TrialCopy>
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/sobre-nos" className="btn btn-ghost">
              Sobre nós
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
