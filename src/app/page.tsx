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
import { trustCommitments } from "@/data/content";
import {
  homeCatalogueCategories,
  homeDeviceExpectations,
  homeFaqs,
  homeIncludedFeatures,
  homeWhyCards,
} from "@/data/home-content";
import { posts } from "@/data/blog";
import { packList } from "@/data/packs";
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
      <JsonLd data={faqJsonLd(homeFaqs)} />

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
          <p className="animate-rise-y label text-white/70">PortugalIPTV</p>
          <h1 className="animate-rise-y-delay-1 mt-5 max-w-4xl text-[40px] tracking-[-1.2px] text-white md:text-[48px] lg:text-[56px]">
            PortugalIPTV — IPTV Portugal para o dia-a-dia
          </h1>
          <p className="animate-rise-y-delay-1 mt-3 max-w-xl text-[20px] leading-[1.2] tracking-[-0.26px] text-white/90 md:text-[24px]">
            Canais PT, desporto e VOD — com instalação guiada e suporte 24/7 quando precisa.
          </p>
          <p className="animate-rise-y-delay-2 mt-5 max-w-lg text-[16px] leading-[1.4] text-slate">
            Mais de 45.000 canais em direto, mais de 200.000 filmes e mais de 40.000 séries. Compare planos, escolha 1,
            2 ou 3 ligações e ative no ecrã que já tem — serviço com ativação e apoio em português, sem listas M3U
            grátis.
          </p>
          <div className="animate-rise-y-delay-2 mt-8 flex flex-wrap gap-3">
            <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/sobre-nos" className="btn btn-ghost" aria-label="Sobre a PortugalIPTV">
              Porquê nós
            </Link>
          </div>
          <p className="mt-6 text-[13px] text-muted">
            Teste 24 horas sob pedido · garantia 7 dias · ativação após pagamento · uptime 99,9% (compromisso de disponibilidade)
          </p>
        </div>
      </section>

      {/* O QUE INCLUI — service snapshot */}
      <section className="border-t border-line bg-surface py-16 md:py-24" aria-labelledby="o-que-inclui-heading">
        <div className="section-shell">
          <p className="label">O serviço</p>
          <h2
            id="o-que-inclui-heading"
            className="mt-4 max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
          >
            O que inclui a PortugalIPTV
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-[1.55] text-slate">
            Números e compromissos do serviço — para perceber o que recebe antes de comparar planos. O detalhe do
            catálogo está em{" "}
            <Link href="/canais" className="text-white underline-offset-4 hover:underline">
              Canais
            </Link>
            ; preços e ligações em{" "}
            <Link href="/precos" className="text-white underline-offset-4 hover:underline">
              Preços
            </Link>
            .
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "+45.000 canais em direto",
                body: "Televisão linear pela Internet — portugueses, desporto e opções internacionais no mesmo plano.",
              },
              {
                title: "+200.000 filmes · +40.000 séries",
                body: "Biblioteca VOD sob pedido, além dos canais em direto, atualizada com o catálogo do serviço.",
              },
              {
                title: "Uptime 99,9%",
                body: "Compromisso de disponibilidade do serviço. A fluidez no ecrã depende também da sua rede.",
              },
              {
                title: "Suporte 24/7",
                body: "Ajuda em português por email e WhatsApp para instalação, login e renovação.",
              },
              {
                title: "1, 2 ou 3 ligações",
                body: "Escolha quantos ecrãs pode usar em simultâneo — à medida da sua casa.",
              },
              {
                title: "Teste 24h · garantia 7 dias",
                body: "Valide a rede antes de pagar; após a compra, a garantia aplica-se conforme a Política de Reembolso.",
              },
            ].map((item) => (
              <li key={item.title} className="border-t border-line pt-5">
                <h3 className="text-[18px] text-white md:text-[20px]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-slate">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VOD GRID */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="section-shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">On demand</p>
              <h2 className="mt-4 max-w-2xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]">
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
            Catálogo atualizado regularmente — filmes e séries sob pedido no plano
          </p>
        </div>
      </section>

      <AnywhereExperience posters={posterImages.slice(0, 3)} />
      <BuyOnlineStatement />
      <HomeHeadAuthority />

      {/* Catalogue categories — customer context, not a channel dump */}
      <section className="border-t border-line py-16 md:py-24" aria-labelledby="catalogo-categorias-heading">
        <div className="section-shell">
          <p className="label">Catálogo</p>
          <h2
            id="catalogo-categorias-heading"
            className="mt-4 max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
          >
            O que encontra no catálogo
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-[1.55] text-slate">
            Resumo por tipo de conteúdo — sem lista interminável de nomes. Para explorar canais em destaque e
            desporto, continue abaixo ou abra a página de canais.
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homeCatalogueCategories.map((cat) => (
              <li key={cat.title}>
                <h3 className="text-[18px] text-white md:text-[20px]">{cat.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-slate">{cat.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[14px] text-slate">
            <Link href="/canais" className="text-white underline-offset-4 hover:underline">
              Ver canais e desporto
            </Link>{" "}
            — grelha e exemplos do que está disponível.
          </p>
        </div>
      </section>

      <ChannelsShowcase channels={channelLogos} />
      <SportsMatchNight competitions={sportsBrands} featured={featuredSportsImage} />

      {/* WHY — customer outcomes */}
      <section className="bg-cloud py-20 text-charcoal md:py-28">
        <div className="section-shell">
          <p className="label !text-[#767d88]">Porquê a PortugalIPTV</p>
          <h2 className="mt-4 max-w-2xl text-[36px] tracking-[-0.9px] text-black md:text-[40px]">
            Feito para noites de jogo e binge
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-charcoal/80">
            Benefícios pensados para o resultado na sala — não só nomes de funcionalidades.
          </p>
          <div className="mt-12 grid gap-px bg-line-light md:grid-cols-2 xl:grid-cols-3">
            {homeWhyCards.map((card) => (
              <article key={card.title} className="bg-cloud p-6 md:p-8">
                <h3 className="text-[20px] tracking-normal text-black">{card.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.45] text-charcoal">{card.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-charcoal/80">
            Quer saber quem somos? Leia a página{" "}
            <Link href="/sobre-nos" className="font-medium text-black underline-offset-4 hover:underline">
              Sobre nós
            </Link>
            .
          </p>
        </div>
      </section>

      {/* IPTV vs cabo / VOD */}
      <section className="section-shell py-16 md:py-24" aria-labelledby="iptv-vs-cabo-heading">
        <p className="label">Comparar opções</p>
        <h2
          id="iptv-vs-cabo-heading"
          className="mt-4 max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
        >
          IPTV vs cabo e vs streaming VOD
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-[1.55] text-slate">
          Três caminhos comuns em Portugal: a TV da operadora (cabo/satélite), apps só de filmes e séries sob pedido, ou
          IPTV com canais em direto na Internet que já tem. Resumo honesto — a explicação completa fica no guia.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-[18px] text-white md:text-[20px]">IPTV</h3>
            <p className="mt-3 text-[14px] leading-[1.5] text-slate">
              Canais em direto pela Internet, com player no dispositivo que escolher. Flexível em ecrãs; a qualidade
              depende da sua rede. Na PortugalIPTV junta linear e VOD no mesmo plano.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] text-white md:text-[20px]">TV por cabo / satélite</h3>
            <p className="mt-3 text-[14px] leading-[1.5] text-slate">
              Infraestrutura e decoder da operadora, muitas vezes com fidelização. Familiar, mas menos livre nos
              dispositivos e nos horários de suporte.
            </p>
          </div>
          <div>
            <h3 className="text-[18px] text-white md:text-[20px]">Streaming VOD</h3>
            <p className="mt-3 text-[14px] leading-[1.5] text-slate">
              Bibliotecas sob pedido (filmes e séries). Excelentes para binge, mas não substituem o jornal da noite nem
              o desporto em direto como um serviço IPTV com canais ao vivo.
            </p>
          </div>
        </div>
        <p className="mt-8 text-[14px] text-slate">
          Quer o detalhe (vantagens, limitações e requisitos)? Leia{" "}
          <Link href="/o-que-e-iptv" className="text-white underline-offset-4 hover:underline">
            o que é IPTV e como funciona
          </Link>
          .
        </p>
      </section>

      {/* PRICING */}
      <section className="section-shell py-20 md:py-28">
        <Pricing />
      </section>

      {/* Pack highlight cards */}
      <section className="section-shell pb-16 md:pb-24" aria-labelledby="home-packs-heading">
        <p className="label">Packs em destaque</p>
        <h2
          id="home-packs-heading"
          className="mt-4 max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
        >
          Quatro planos com página própria
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-slate">
          Preços ao vivo do serviço: €25, €45, €89 e €104 conforme duração e ligações (1, 2 ou 3). A grelha completa
          está em Preços.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {packList.map((pack) => {
            const price = pack.getPrice();
            const usdPrice = pack.getUsdPrice();
            return (
              <li key={pack.path}>
                <Link
                  href={pack.path}
                  className="block h-full border border-line bg-deep p-5 transition hover:border-white/25"
                >
                  <h3 className="text-[18px] text-white">{pack.shortName}</h3>
                  <p className="mt-2 text-[13px] text-muted">
                    {pack.durationLabel} · {pack.connections}{" "}
                    {pack.connections === 1 ? "ligação" : "ligações"}
                  </p>
                  <p className="mt-4 text-[22px] tracking-[-0.4px] text-white">
                    €{price}
                    <span className="ml-1 text-[13px] font-normal text-slate">{pack.pricePeriodLabel}</span>
                  </p>
                  <p className="mt-1 text-[13px] text-slate">≈ ${usdPrice} USD at checkout</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 text-[14px] text-slate">
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Ver todos os planos
          </Link>{" "}
          — comparar na matriz completa antes de comprar.
        </p>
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

      {/* DEVICES — install bridge */}
      <section className="section-shell py-16 md:py-24" aria-labelledby="devices-heading">
        <p className="label">Compatibilidade</p>
        <h2
          id="devices-heading"
          className="mt-4 max-w-2xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
        >
          Funciona nos dispositivos que já tem
        </h2>
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.5] text-slate">
          Depois de receber as credenciais, instala um player compatível e introduz os dados de acesso. Não precisa de
          hardware especial — Smart TV, Fire Stick, Android, Windows, iOS ou MAG conforme o que já tem em casa.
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
          <Link href="/apps" className="btn btn-ghost">
            Ver aplicações compatíveis
          </Link>
          <Link href="/installation-guides" className="btn btn-ghost">
            Guias passo a passo
          </Link>
          <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
            Ver planos
          </Link>
        </div>
      </section>

      {/* FEATURE DEPTH */}
      <section className="border-y border-line bg-surface py-20 md:py-28">
        <div className="section-shell">
          <p className="label">Incluído</p>
          <h2 className="mt-4 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">
            O que recebe com o serviço
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-slate">
            Funcionalidades com o resultado esperado no dia-a-dia — não só uma lista de nomes.
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homeIncludedFeatures.map((item) => (
              <li key={item.title} className="border-t border-line pt-4">
                <h3 className="text-[16px] text-white">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.45] text-slate">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRUST */}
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

      {/* Trial + guarantee — closing risk reversal */}
      <section className="section-shell pb-16" aria-labelledby="garantia-heading">
        <div className="border border-line bg-surface px-6 py-10 md:px-10 md:py-12">
          <p className="label">Antes e depois da compra</p>
          <h2
            id="garantia-heading"
            className="mt-4 max-w-2xl text-[28px] tracking-[-0.6px] text-white md:text-[40px] md:tracking-[-0.9px]"
          >
            Teste de 24 horas e garantia de 7 dias
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-[18px] text-white">Teste de 24 horas</h3>
              <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                Peça ao suporte um teste de 24 horas antes de pagar — para validar o dispositivo, a app e a sua rede em
                casa. Não é um período ilimitado «grátis»; é uma janela controlada para decidir com informação.
              </p>
            </div>
            <div>
              <h3 className="text-[18px] text-white">Garantia de 7 dias</h3>
              <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                Depois da compra, a garantia de 7 dias aplica-se conforme a nossa{" "}
                <Link href="/refund-policy" className="text-white underline-offset-4 hover:underline">
                  Política de Reembolso
                </Link>
                . Assim reduz o risco se algo não correr como esperado nos primeiros dias.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/faq" className="btn btn-ghost">
              Perguntas frequentes
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section id="faq" className="section-shell py-16 md:py-24">
        <p className="label mb-4">Suporte</p>
        <h2 className="mb-10 text-[36px] tracking-[-0.9px] text-white md:text-[40px]">Perguntas frequentes</h2>
        <FAQ items={homeFaqs} />
        <p className="mt-8 text-[14px] text-slate">
          Mais respostas no{" "}
          <Link href="/faq" className="text-white hover:underline">
            FAQ completo
          </Link>
          . Precisa de instalar? Veja{" "}
          <Link href="/apps" className="text-white hover:underline">
            aplicações e dispositivos
          </Link>{" "}
          ou os{" "}
          <Link href="/installation-guides" className="text-white hover:underline">
            guias passo a passo
          </Link>
          .
        </p>
      </section>

      {/* Glossary */}
      <section className="section-shell border-t border-line py-16 md:py-24" aria-labelledby="glossario-iptv-heading">
        <p className="label mb-4">Termos</p>
        <h2
          id="glossario-iptv-heading"
          className="max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[40px]"
        >
          Glossário IPTV — termos úteis
        </h2>
        <p className="mt-4 max-w-3xl text-[14px] leading-[1.55] text-slate">
          Pequeno dicionário dos termos que encontrará ao configurar o serviço. Para a explicação completa de como a
          tecnologia funciona, leia{" "}
          <Link href="/o-que-e-iptv" className="text-white underline-offset-4 hover:underline">
            o que é IPTV
          </Link>
          .
        </p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              t: "IPTV",
              d: "Televisão por protocolo de Internet: o sinal chega pela sua rede até um leitor (app) no dispositivo, em vez de um cabo coaxial tradicional da operadora.",
            },
            {
              t: "EPG",
              d: "Electronic Program Guide — o guia de programação na app, com grelha de horários e canais, semelhante à tabela da televisão clássica.",
            },
            {
              t: "VOD",
              d: "Video on Demand — filmes e séries sob pedido, quando o plano e o catálogo os incluem, separados dos canais em direto.",
            },
            {
              t: "M3U / M3U8",
              d: "Formato de lista de streaming. Na PortugalIPTV o método recomendado é Xtream Codes; M3U só quando o suporte o indicar. Evite listas anónimas «grátis».",
            },
            {
              t: "Xtream Codes",
              d: "Método de login com URL do servidor, utilizador e palavra-passe. É o fluxo padrão após ativar o plano — fácil de colar no player.",
            },
            {
              t: "4K",
              d: "Resolução Ultra HD, quando o canal, o plano e a sua internet o permitem. Em Full HD, na prática recomenda-se cerca de 15–20 Mbps estáveis no dispositivo.",
            },
            {
              t: "Buffering",
              d: "Interrupções ou carregamentos quando a rede, o Wi‑Fi ou o player não acompanham o stream. Melhore com cabo ou 5 GHz e um checklist de rede.",
            },
            {
              t: "Stalker / portal MAG",
              d: "Em boxes MAG ou STB compatíveis, o acesso costuma ser por URL de portal (por vezes chamado Stalker) e endereço MAC, em vez da app com Xtream.",
            },
          ].map((item) => (
            <div key={item.t}>
              <dt className="text-[18px] text-white md:text-[20px]">{item.t}</dt>
              <dd className="mt-2 text-[14px] leading-[1.5] text-slate">{item.d}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-[14px] text-slate">
          Tem buffering no jogo? Veja o{" "}
          <Link
            href="/blog/iptv-nao-funciona-buffering-portugal"
            className="text-white underline-offset-4 hover:underline"
          >
            checklist de buffering
          </Link>
          . Para instalar no dispositivo, vá a{" "}
          <Link href="/apps" className="text-white underline-offset-4 hover:underline">
            aplicações
          </Link>
          .
        </p>
      </section>

      {/* Como começar — clear path */}
      <section className="border-t border-line bg-deep py-16 md:py-24" aria-labelledby="como-comecar-heading">
        <div className="section-shell space-y-10">
          <div>
            <p className="label">Passo a passo</p>
            <h2
              id="como-comecar-heading"
              className="mt-4 text-[28px] text-white md:text-[36px] md:tracking-[-0.9px]"
            >
              Como começar
            </h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-[1.55] text-slate">
              Do plano ao primeiro stream: escolha, pague, receba os dados, configure o player e comece a ver. O suporte
              24/7 ajuda se travar nalgum passo.
            </p>
          </div>
          <ol className="grid gap-6 md:grid-cols-5">
            {[
              {
                t: "Escolher o plano",
                b: "Compare duração e 1, 2 ou 3 ligações em Preços ou nos packs em destaque.",
              },
              {
                t: "Concluir o pagamento",
                b: "Checkout com cartão ou carteira digital. Pagamento único, sem renovação automática surpresa.",
              },
              {
                t: "Receber o acesso",
                b: "Após a confirmação do pagamento, recebe as credenciais por canais privados.",
              },
              {
                t: "Configurar o player",
                b: "Instale a app no seu dispositivo e introduza Xtream Codes (ou o método indicado para MAG).",
              },
              {
                t: "Começar a ver",
                b: "Canais em direto, desporto e VOD no ecrã. Peça ajuda ao suporte se o login falhar.",
              },
            ].map((step, i) => (
              <li key={step.t} className="border-t border-line pt-4">
                <span className="micro text-white">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[16px] text-white">{step.t}</h3>
                <p className="mt-2 text-[13px] leading-[1.45] text-slate">{step.b}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Link href="/precos" className="btn btn-solid" aria-label="Ver planos">
              Ver planos
            </Link>
            <Link href="/installation-guides" className="btn btn-ghost">
              Guias de instalação
            </Link>
            <Link href="/renew" className="btn btn-ghost">
              Renovar plano
            </Link>
          </div>
        </div>
      </section>

      {/* BLOG + explore + final CTA */}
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
              href: "/apps",
              label: "Aplicações IPTV",
              description: "Dispositivos e instalação.",
            },
            {
              href: "/precos",
              label: "Comprar IPTV Portugal",
              description: "Planos, preço e ligações.",
            },
            {
              href: "/faq",
              label: "FAQ IPTV Portugal",
              description: "Respostas de suporte.",
            },
            {
              href: "/blog/melhor-iptv-portugal-2026",
              label: "Melhor IPTV Portugal 2026",
              description: "Checklist antes de assinar.",
            },
          ]}
        />

        <div className="mt-16 border border-line bg-deep px-6 py-10 text-center md:px-10">
          <h2 className="text-[28px] tracking-[-0.6px] text-white md:text-[36px] md:tracking-[-0.9px]">
            Pronto para começar?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.55] text-slate">
            Compare os planos (€25, €45, €89 ou €104), peça o teste de 24 horas se quiser validar a rede, e conte com a
            garantia de 7 dias após a compra.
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
