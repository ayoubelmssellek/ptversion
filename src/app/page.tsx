import Image from "next/image";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import Pricing from "@/components/Pricing";
import RelatedContent from "@/components/RelatedContent";
import AnywhereExperience from "@/components/home/AnywhereExperience";
import BuyOnlineStatement from "@/components/home/BuyOnlineStatement";
import ChannelsShowcase from "@/components/home/ChannelsShowcase";
import HomeHeadAuthority from "@/components/home/HomeHeadAuthority";
import SportsMatchNight from "@/components/home/SportsMatchNight";
import {
  faqs,
  featureBullets,
  trustCommitments,
  whyCards,
} from "@/data/content";
import { posts } from "@/data/blog";
import {
  channelLogos,
  entertainmentBrands,
  featuredSportsImage,
  paymentMethods,
  posterImages,
  sportsBrands,
} from "@/data/media";
import { buildMetadata, faqJsonLd, siteConfig } from "@/lib/seo";
import heroImage from "@/assets/images/portugaliptv-na-smart-tv-da-sala.jpeg";

export const metadata = buildMetadata({
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      {/* CINEMATIC HERO — full bleed */}
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src={heroImage}
          alt="PortugalIPTV na Smart TV da sala — pessoa a ver catálogo IPTV Portugal"
          title="PortugalIPTV na Smart TV da sala"
          fill
          priority
          quality={65}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/30" />

        <div className="section-shell relative flex min-h-[100svh] flex-col justify-end pb-16 pt-28 md:pb-24">
          {/* Motion-only rise: no opacity:0 so H1 cannot delay LCP */}
          <p className="animate-rise-y label text-white/70">PortugalIPTV</p>
          <h1 className="animate-rise-y-delay-1 mt-5 max-w-4xl text-[40px] tracking-[-1.2px] text-white md:text-[48px] lg:text-[56px]">
            PortugalIPTV — IPTV Portugal para o dia-a-dia
          </h1>
          <p className="animate-rise-y-delay-1 mt-3 max-w-xl text-[20px] leading-[1.2] tracking-[-0.26px] text-white/90 md:text-[24px]">
            Canais PT, desporto e VOD — com instalação guiada e suporte quando precisa.
          </p>
          <p className="animate-rise-y-delay-2 mt-5 max-w-lg text-[16px] leading-[1.4] text-slate">
            Compare planos e preços, escolha o número de ligações e ative no ecrã que já tem. Sem listas M3U grátis —
            serviço com ativação e apoio em português.
          </p>
          <div className="animate-rise-y-delay-2 mt-8 flex flex-wrap gap-3">
            <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/why-us" className="btn btn-ghost" aria-label="Sobre a PortugalIPTV">
              Porquê nós
            </Link>
          </div>
          <p className="mt-6 text-[13px] text-muted">
            Teste 24h sob pedido · garantia 7 dias · ativação após pagamento
          </p>
        </div>
      </section>

      {/* VOD GRID */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="section-shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">On demand</p>
              <h2 className="mt-4 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">
                Filmes e séries para ver quando quiser
              </h2>
            </div>
            <Link href="/channels" className="btn btn-ghost">
              Ver canais
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            {posterImages.map((poster) => (
              <div key={poster.entity} className="img-frame relative aspect-[2/3]">
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  title={poster.title}
                  fill
                  className="object-cover"
                  sizes="16vw"
                />
              </div>
            ))}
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
            Catálogo atualizado regularmente — comece a ver após a ativação
          </p>
        </div>
      </section>

      <AnywhereExperience posters={posterImages.slice(0, 3)} />
      <BuyOnlineStatement />
      <HomeHeadAuthority />
      <ChannelsShowcase channels={channelLogos} />
      <SportsMatchNight competitions={sportsBrands} featured={featuredSportsImage} />

      {/* WHY */}
      <section className="bg-cloud py-20 text-charcoal md:py-28">
        <div className="section-shell">
          <p className="label !text-[#767d88]">Porquê a PortugalIPTV</p>
          <h2 className="mt-4 max-w-2xl text-[36px] tracking-[-0.9px] text-black md:text-[40px]">
            Feito para noites de jogo e binge
          </h2>
          <div className="mt-12 grid gap-px bg-line-light md:grid-cols-2 xl:grid-cols-3">
            {whyCards.map((card) => (
              <article key={card.title} className="bg-cloud p-6 md:p-8">
                <h3 className="text-[20px] tracking-normal text-black">{card.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.45] text-charcoal">{card.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-charcoal/80">
            Quer saber quem somos? Leia a página{" "}
            <Link href="/why-us" className="font-medium text-black underline-offset-4 hover:underline">
              Sobre nós
            </Link>
            .
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section className="section-shell py-20 md:py-28">
        <Pricing />
      </section>

      {/* PAYMENTS */}
      <section className="section-shell pb-16 md:pb-24">
        <p className="label text-center">Pagamentos seguros</p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4" aria-label="Métodos de pagamento">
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
        <p className="mt-8 text-center text-[13px] text-muted">
          Cartões e carteiras digitais · dados de acesso enviados após confirmação do pedido
        </p>
      </section>

      {/* DEVICES */}
      <section className="section-shell py-16 md:py-24">
        <p className="label">Compatibilidade</p>
        <h2 className="mt-4 max-w-2xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]">
          Funciona nos dispositivos que já tem
        </h2>
        <p className="mt-5 max-w-xl text-[16px] text-slate">
          Smart TV, Fire Stick, Android, Windows, iOS e MAG — siga o guia do seu ecrã depois de ativar a conta.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-mid">
          {["Smart TV", "Android / Google TV", "Fire Stick / box", "Windows / Mac", "iPhone / iPad", "MAG"].map(
            (d) => (
              <span key={d}>{d}</span>
            ),
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/installation-guides" className="btn btn-ghost">
            Guias de instalação
          </Link>
          <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver planos">
            Ver planos
          </Link>
        </div>
      </section>

      {/* FEATURE BULLETS */}
      <section className="border-y border-line bg-surface py-20 md:py-28">
        <div className="section-shell">
          <p className="label">Incluído</p>
          <h2 className="mt-4 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">
            O que recebe com o serviço
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureBullets.map((item) => (
              <li key={item} className="border-t border-line pt-4 text-[14px] text-slate">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRUST — factual commitments, not fake reviews */}
      <section className="section-shell pb-20 md:pb-28">
        <p className="label">Compromissos</p>
        <h2 className="mt-4 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">
          O que pode esperar de nós
        </h2>
        <p className="mt-3 max-w-2xl text-[14px] text-slate">
          Sem avaliações inventadas. Estes são os compromissos reais do serviço PortugalIPTV.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {trustCommitments.map((item) => (
            <article key={item.title} className="border border-line bg-deep p-6">
              <h3 className="text-[18px] text-white">{item.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.45] text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MONEY BACK */}
      <section className="section-shell pb-16">
        <div className="flex flex-col justify-between gap-6 border border-line bg-surface px-6 py-8 md:flex-row md:items-center md:px-10">
          <div>
            <h2 className="text-[24px] text-white md:text-[36px] md:tracking-[-0.9px]">Garantia de 7 dias</h2>
            <p className="mt-3 max-w-xl text-[14px] text-slate">
              Peça o teste de 24 horas ao suporte antes de pagar. Depois da compra, a garantia de 7 dias aplica-se
              conforme a nossa{" "}
              <Link href="/refund-policy" className="text-white underline-offset-4 hover:underline">
                Política de Reembolso
              </Link>
              .
            </p>
          </div>
          <Link href="/subscriptions" className="btn btn-solid shrink-0" aria-label="Ver planos">
            Ver planos
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-shell py-16 md:py-24">
        <p className="label mb-4">Suporte</p>
        <h2 className="mb-10 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">Perguntas frequentes</h2>
        <FAQ />
        <p className="mt-8 text-[14px] text-slate">
          Precisa de ajuda a instalar? Veja os{" "}
          <Link href="/installation-guides" className="text-white hover:underline">
            guias de instalação
          </Link>{" "}
          ou o{" "}
          <Link href="/blog" className="text-white hover:underline">
            blog
          </Link>
          .
        </p>
      </section>

      {/* HOW IT WORKS — clean, not stuffed */}
      <section className="border-t border-line bg-deep py-16 md:py-24">
        <div className="section-shell space-y-10">
          <div>
            <h2 className="text-[24px] text-white md:text-[36px] md:tracking-[-0.9px]">Como começar</h2>
            <p className="mt-4 max-w-3xl text-[14px] leading-[1.45] text-slate">
              Quatro passos simples: escolha o plano, conclua o pagamento, instale o player e comece a ver. O suporte
              ajuda se travar nalgum passo.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                t: "Canais e desporto",
                b: "Conteúdos portugueses e internacionais, com foco em noites de Liga e Sport TV.",
              },
              {
                t: "Streaming estável",
                b: "Priorizamos continuidade e anti-freeze — a qualidade depende também da sua rede.",
              },
              {
                t: "Instalação guiada",
                b: "Tutoriais para Smart TV, Android, Fire Stick, iOS e MAG.",
              },
              {
                t: "Suporte contínuo",
                b: "Email e WhatsApp para ativação, renovação e resolução de problemas.",
              },
            ].map((b) => (
              <div key={b.t}>
                <h3 className="text-[20px] text-white">{b.t}</h3>
                <p className="mt-2 text-[14px] text-slate">{b.b}</p>
              </div>
            ))}
          </div>
          <ol className="grid gap-4 md:grid-cols-4">
            {["Escolher o plano", "Concluir o pagamento", "Instalar o player", "Começar a ver"].map((step, i) => (
              <li key={step} className="border-t border-line pt-4 text-[14px] text-slate">
                <span className="micro text-white">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-white">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BLOG */}
      <section className="section-shell py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="label">Guias</p>
            <h2 className="mt-4 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">Artigos úteis</h2>
          </div>
          <Link href="/blog" className="text-[14px] text-slate hover:text-white">
            Ver blog
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[...posts]
            .sort((a, b) => b.date.localeCompare(a.date))
            .slice(0, 4)
            .map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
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
              <h3 className="mt-4 text-[20px] leading-[1.15] text-white group-hover:text-slate">{post.title}</h3>
              <p className="mt-2 line-clamp-2 text-[13px] text-mid">{post.excerpt}</p>
            </Link>
          ))}
        </div>
        <RelatedContent
          title="Páginas importantes"
          links={[
            {
              href: "/subscriptions",
              label: "Comprar IPTV Portugal",
              description: "Planos, preço e ligações.",
            },
            {
              href: "/blog/melhor-iptv-portugal-2026",
              label: "Melhor IPTV Portugal 2026",
              description: "Checklist antes de assinar.",
            },
            {
              href: "/channels",
              label: "Canais IPTV Portugal",
              description: "Catálogo PT e desporto.",
            },
            {
              href: "/why-us",
              label: "Sobre nós",
              description: "Quem somos e como ajudamos.",
            },
          ]}
        />
        <div className="mt-12 text-center">
          <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver planos">
            Ver planos
          </Link>
        </div>
      </section>
    </>
  );
}
