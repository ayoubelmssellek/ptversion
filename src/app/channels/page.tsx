import type { Metadata } from "next";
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
import { channelFaqs } from "@/data/channels-page";
import { channelLogos, entertainmentBrands, sportsBrands } from "@/data/media";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Canais IPTV Portugal — RTP, SIC, TVI e desporto",
  description:
    "Catálogo Canais IPTV Portugal: RTP, SIC, TVI, Sport TV, Liga Portugal e Benfica TV. Hub PortugalIPTV — o que existe no serviço (como ver Sport TV está no blog).",
  path: "/channels",
});

const portugueseChannels = channelLogos.filter((channel) =>
  ["RTP1", "RTP2", "SIC", "TVI", "CM TV", "CNN Portugal", "Sport TV", "Benfica TV"].includes(channel.entity),
);

const heroLogos = channelLogos.filter((channel) =>
  ["RTP1", "SIC", "TVI", "Sport TV", "CNN Portugal", "Benfica TV", "CM TV", "RTP2"].includes(channel.entity),
);

export default function ChannelsPage() {
  return (
    <main>
      <JsonLd data={faqJsonLd(channelFaqs)} />

      <div className="section-shell pt-8 md:pt-10">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Canais IPTV Portugal", path: "/channels" },
          ]}
        />
      </div>

      <ChannelsHero floatingLogos={heroLogos} />
      <ChannelCategories />
      <FeaturedPortugueseChannels channels={portugueseChannels} />
      <PortugueseSports sportsLogos={sportsBrands} channelLogos={channelLogos} />
      <ChannelsSportAuthority />
      <StreamingPlatforms platforms={entertainmentBrands} />
      <InternationalChannels />
      <ChannelsStats />
      <WhyLibrary />

      <section className="section-shell py-16 md:py-24">
        <h2 className="mb-8 text-[24px] text-white md:text-[36px] md:tracking-[-0.9px]">
          FAQ — canais e desporto
        </h2>
        <FAQ items={channelFaqs} />
      </section>

      <div className="section-shell pb-16 md:pb-24">
        <RelatedContent
          title="Desporto e próximos passos"
          links={[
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
              href: "/subscriptions",
              label: "Ver planos e preços",
              description: "1, 2 ou 3 ligações para noites de jogo.",
            },
            {
              href: "/installation-guides",
              label: "Instalar nos dispositivos",
              description: "Smart TV, Fire Stick, Android, iOS e MAG.",
            },
            {
              href: "/blog/iptv-nao-funciona-buffering-portugal",
              label: "Buffering no jogo?",
              description: "Checklist de rede e player.",
            },
          ]}
        />
      </div>
      <ChannelsFinalCta />
    </main>
  );
}
