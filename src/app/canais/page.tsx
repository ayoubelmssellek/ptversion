import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ChannelCategories from "@/components/channels/ChannelCategories";
import ChannelsFinalCta from "@/components/channels/ChannelsFinalCta";
import ChannelsHero from "@/components/channels/ChannelsHero";
import ChannelsSportAuthority from "@/components/channels/ChannelsSportAuthority";
import ChannelsStats from "@/components/channels/ChannelsStats";
import FeaturedPortugueseChannels from "@/components/channels/FeaturedPortugueseChannels";
import InternationalChannels from "@/components/channels/InternationalChannels";
import PortugueseSports from "@/components/channels/PortugueseSports";
import StreamingPlatforms from "@/components/channels/StreamingPlatforms";
import WhyLibrary from "@/components/channels/WhyLibrary";
import RelatedContent from "@/components/RelatedContent";
import { canaisPageFaqs } from "@/data/channels-page";
import { channelLogos, entertainmentBrands, sportsBrands } from "@/data/media";
import { buildMetadata, faqJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Canais IPTV Portugal — catálogo PT, desporto e VOD",
  description:
    "Catálogo Canais IPTV Portugal: exemplos PT (RTP, SIC, TVI), desporto, EPG, filmes e séries. Veja o que pode encontrar no serviço PortugalIPTV e como começar.",
  path: "/canais",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Canais IPTV Portugal", path: "/canais" },
];

const portugueseChannels = channelLogos.filter((channel) =>
  ["RTP1", "RTP2", "SIC", "TVI", "CM TV", "CNN Portugal", "Sport TV", "Benfica TV"].includes(channel.entity),
);

const heroLogos = channelLogos.filter((channel) =>
  ["RTP1", "SIC", "TVI", "Sport TV", "CNN Portugal", "Benfica TV", "CM TV", "RTP2"].includes(channel.entity),
);

export default function ChannelsPage() {
  return (
    <main>
      <JsonLd
        data={[
          faqJsonLd(canaisPageFaqs),
          itemListJsonLd({
            name: "Canais portugueses em destaque",
            description:
              "Seleção de canais portugueses visível nesta página do catálogo PortugalIPTV (não é uma lista M3U para download).",
            path: "/canais",
            items: portugueseChannels.map((channel) => ({ name: channel.entity })),
          }),
        ]}
      />

      <div className="section-shell pt-8 md:pt-10">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      {/* 1. Hero */}
      <ChannelsHero floatingLogos={heroLogos} />

      {/* 2. Como funciona o catálogo */}
      <section className="section-shell py-16 md:py-20" aria-labelledby="catalogo-heading">
        <p className="label">Como funciona</p>
        <h2 id="catalogo-heading" className="mt-4 max-w-2xl text-[32px] tracking-[-0.8px] text-white md:text-[40px]">
          Como funciona o catálogo PortugalIPTV
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
          <p>
            A PortugalIPTV é um <strong className="text-white">serviço IPTV pago</strong>: após a compra recebe
            credenciais privadas e carrega o catálogo num player compatível (método habitual: Xtream Codes). Os canais e
            o VOD organizam-se por categorias dentro da aplicação — não é uma lista M3U anónima partilhada em fóruns.
          </p>
          <p>
            A disponibilidade de canais e títulos pode mudar. Confirme sempre o catálogo ativo no player com a sua conta.
            Para perceber a tecnologia, veja{" "}
            <Link href="/o-que-e-iptv" className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">
              o que é IPTV
            </Link>
            ; para escolher o leitor, veja as{" "}
            <Link href="/aplicacoes" className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white">
              aplicações compatíveis
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 3. Categorias */}
      <ChannelCategories />

      {/* 4. Canais portugueses em destaque */}
      <FeaturedPortugueseChannels channels={portugueseChannels} />

      {/* 5. Desporto */}
      <PortugueseSports sportsLogos={sportsBrands} channelLogos={channelLogos} />
      <ChannelsSportAuthority />

      {/* 6. Notícias, infantil e entretenimento */}
      <section className="section-shell py-16 md:py-20" aria-labelledby="mais-categorias-heading">
        <p className="label">Além do desporto</p>
        <h2 id="mais-categorias-heading" className="mt-4 max-w-2xl text-[32px] tracking-[-0.8px] text-white md:text-[40px]">
          Notícias, infantil e entretenimento
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
          <p>
            O catálogo não se limita ao futebol. Em notícias, exemplos conhecidos incluem CM TV e CNN Portugal — úteis
            para o dia a dia em Portugal. Há também categorias de entretenimento e conteúdo infantil para famílias;
            confirme os nomes exactos no player após o login.
          </p>
          <p>
            Use favoritos e categorias no player para organizar o que importa em casa: notícias de manhã, desporto à
            noite, infantil no fim de semana. Sem contagens inventadas — o que conta é o que está ativo na sua conta.
          </p>
        </div>
      </section>

      {/* 7. Filmes, séries e VOD */}
      <section id="vod" className="section-shell scroll-mt-24 pb-8 md:pb-10" aria-labelledby="vod-heading">
        <p className="label">Em direto e sob pedido</p>
        <h2 id="vod-heading" className="mt-4 max-w-2xl text-[32px] tracking-[-0.8px] text-white md:text-[40px]">
          Filmes, séries e VOD
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
          <p>
            <strong className="text-white">TV em direto</strong> segue a grelha linear (notícias, desporto, generalistas).{" "}
            <strong className="text-white">VOD</strong> (video on demand) são filmes e séries sob pedido, no mesmo
            serviço e login. No serviço há mais de 200.000 filmes e mais de 40.000 séries; nesta página usamos também a
            moldura 140K+ VOD onde a descoberta visual faz sentido.
          </p>
          <p>
            Os logótipos de plataformas abaixo são referência visual de estilo de conteúdo — não significam subscrições
            oficiais Netflix, Disney+, HBO Max ou equivalentes incluídas no plano.
          </p>
        </div>
      </section>
      <StreamingPlatforms platforms={entertainmentBrands} />

      {/* 8. EPG */}
      <section className="border-y border-line bg-deep py-16 md:py-20" aria-labelledby="epg-heading">
        <div className="section-shell max-w-3xl">
          <p className="label">Guia TV</p>
          <h2 id="epg-heading" className="mt-4 text-[32px] tracking-[-0.8px] text-white md:text-[40px]">
            EPG — guia electrónico de programação
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-[1.6] text-slate">
            <p>
              O <strong className="text-white">EPG</strong> (Electronic Programme Guide) é a grelha de horários e
              programas no player: ajuda a ver o que está a passar, o que vem a seguir e a navegar com mais facilidade.
            </p>
            <p>
              O acesso ao EPG faz-se através da aplicação compatível, quando o canal e o catálogo o incluem. Não
              afirmamos cobertura a 100% de todos os canais — confirme no seu dispositivo após o login.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Internacionais */}
      <InternationalChannels />

      {/* 10. Dispositivos */}
      <section className="section-shell py-16 md:py-20" aria-labelledby="dispositivos-heading">
        <p className="label">Onde ver</p>
        <h2 id="dispositivos-heading" className="mt-4 max-w-2xl text-[32px] tracking-[-0.8px] text-white md:text-[40px]">
          Dispositivos e aplicações
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
          <p>
            O catálogo aparece no <strong className="text-white">player</strong> — a aplicação que instala no aparelho.
            Classes de dispositivo já estabelecidas: Smart TV, Fire Stick, Android, iOS, MAG e PC. Escolha a app certa e
            configure Xtream (ou o método indicado para MAG).
          </p>
          <p>
            Esta página explica o catálogo; a instalação passo a passo está nos guias. Não substituímos um guia completo
            aqui.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/aplicacoes" className="btn btn-solid" aria-label="Ver aplicações compatíveis">
            Ver aplicações
          </Link>
          <Link href="/guias-instalacao" className="btn btn-ghost" aria-label="Ver guias de instalação">
            Guias de instalação
          </Link>
        </div>
      </section>

      {/* 11. Números do serviço */}
      <ChannelsStats />
      <WhyLibrary />

      {/* 12. FAQ */}
      <section className="section-shell py-16 md:py-24" aria-labelledby="faq-canais-heading">
        <h2 id="faq-canais-heading" className="mb-8 text-[24px] text-white md:text-[36px] md:tracking-[-0.9px]">
          Perguntas frequentes sobre o catálogo
        </h2>
        <FAQ items={canaisPageFaqs} />
      </section>

      {/* 13. Continua a explorar */}
      <div className="section-shell pb-16 md:pb-24">
        <RelatedContent
          title="Continua a explorar"
          links={[
            {
              href: "/precos",
              label: "Preços e planos",
              description: "1, 2 ou 3 ligações — escolha o plano certo.",
            },
            {
              href: "/aplicacoes",
              label: "Aplicações compatíveis",
              description: "Smart TV, Fire Stick, Android, iOS, MAG e PC.",
            },
            {
              href: "/o-que-e-iptv",
              label: "O que é IPTV",
              description: "Como funciona o serviço e o player.",
            },
            {
              href: "/guias-instalacao",
              label: "Guias de instalação",
              description: "Configurar o player no seu dispositivo.",
            },
            {
              href: "/perguntas-frequentes",
              label: "FAQ geral",
              description: "Instalação, buffering e suporte.",
            },
            {
              href: "/sobre-nos",
              label: "Sobre nós",
              description: "Quem somos e como trabalhamos.",
            },
            {
              href: "/blog/iptv-sport-tv-portugal",
              label: "IPTV Sport TV Portugal",
              description: "Como ver Sport TV com plano e player.",
            },
            {
              href: "/blog/iptv-liga-portugal-e-benfica-tv",
              label: "Liga Portugal e Benfica TV",
              description: "Desporto de clube e jornadas.",
            },
            {
              href: "/blog/iptv-nao-funciona-buffering-portugal",
              label: "Buffering no jogo?",
              description: "Checklist de rede e player.",
            },
            {
              href: "/blog/iptv-legal-portugal",
              label: "IPTV e legalidade em Portugal",
              description: "Contexto útil antes de decidir.",
            },
          ]}
        />
      </div>

      {/* 14. Closing CTA */}
      <ChannelsFinalCta />
    </main>
  );
}
