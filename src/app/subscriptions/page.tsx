import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import Pricing from "@/components/Pricing";
import RelatedContent from "@/components/RelatedContent";
import { faqs, plans, subscriptionFaqs } from "@/data/content";
import { buildMetadata, faqJsonLd, productOffersJsonLd, serviceJsonLd } from "@/lib/seo";
import subscriptionsHero from "@/assets/images/parede-digital-de-ecrãs-de-streaming.webp";

export const metadata: Metadata = buildMetadata({
  title: "Comprar IPTV Portugal — planos e preços",
  description:
    "Comprar IPTV Portugal: grelha de planos, preço e 1–3 ligações. Página comercial oficial — ativação após pagamento, teste 24h e garantia 7 dias.",
  path: "/subscriptions",
});

const connectionCompare = [
  {
    title: "1 ligação",
    body: "Ideal se vê num só ecrã de cada vez — Smart TV na sala ou Fire Stick. O telemóvel pode usar a mesma conta, mas não em simultâneo com a TV.",
    bestFor: "Uma pessoa / um ecrã principal",
  },
  {
    title: "2 ligações",
    body: "Sala + quarto, ou TV + tablet ao mesmo tempo. Evita o clássico “alguém tirou o jogo” quando há dois ecrãs ativos.",
    bestFor: "Casal ou dois ecrãs habituais",
  },
  {
    title: "3 ligações (pack familiar)",
    body: "Várias TVs ou família grande. Cada stream em direto ou VOD conta para o limite — escolha só o que precisa para não pagar ecrãs a mais.",
    bestFor: "Família / várias salas",
  },
];

export default function SubscriptionsPage() {
  const commercialFaqs = [...subscriptionFaqs, ...faqs.slice(0, 4)];

  return (
    <>
      <JsonLd data={[serviceJsonLd(), ...productOffersJsonLd([...plans.one, ...plans.two]), faqJsonLd(subscriptionFaqs)]} />

      <section className="relative isolate min-h-[70svh] overflow-hidden md:min-h-[80svh]">
        <Image
          src={subscriptionsHero}
          alt="Parede digital de ecrãs de streaming — canais, filmes e broadcasts"
          title="Parede digital de ecrãs de streaming"
          fill
          priority
          quality={65}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/35" />

        <div className="section-shell relative flex min-h-[70svh] flex-col justify-end pb-14 pt-24 md:min-h-[80svh] md:pb-20 md:pt-28">
          <Breadcrumbs
            items={[
              { name: "Início", path: "/" },
              { name: "Comprar IPTV", path: "/subscriptions" },
            ]}
          />
          <p className="animate-rise mt-6 label text-white/70">Assinatura · preços · ligações</p>
          <h1 className="animate-rise-delay-1 mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px] lg:text-[56px]">
            Comprar IPTV Portugal
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-2xl text-[16px] leading-[1.5] text-slate md:text-[18px]">
            Compare a assinatura IPTV Portugal por duração e número de ligações. Pagamento único, ativação após
            confirmação e suporte em português para instalar no ecrã que já tem.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <a href="#planos" className="btn btn-solid" aria-label="Ver planos IPTV Portugal">
              Ver planos e preços
            </a>
            <Link href="/channels" className="btn btn-ghost" aria-label="Ver canais IPTV Portugal">
              Ver canais PT
            </Link>
          </div>
        </div>
      </section>

      <div className="section-shell py-16 md:py-24">
        <div id="planos">
          <Pricing />
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-[24px] text-white">IPTV Portugal preço — como ler os planos</h2>
          <p className="mt-4 text-[15px] leading-7 text-slate">
            O preço desce nos planos mais longos (6 meses, 1 ano, 2 anos) porque paga à cabeça e evita renovações
            mensais esquecidas. O valor por ligação não é “ilimitado”: cada ecrã a reproduzir em simultâneo consome uma
            conexão do plano. Se só precisa da sala, comece com 1 ligação; se a casa tem dois hábitos de visionamento,
            as 2 ligações costumam ser o equilíbrio certo.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-slate">
            Esta página é onde compra e vê os preços atualizados. Para entender a lógica (duração × ligações × custo
            mensal equivalente) sem a grelha de checkout, leia o guia educativo{" "}
            <Link href="/blog/iptv-portugal-preco-planos" className="text-white underline-offset-4 hover:underline">
              como ler o preço IPTV
            </Link>
            . Critérios de escolha além do preço:{" "}
            <Link href="/blog/melhor-iptv-portugal-2026" className="text-white underline-offset-4 hover:underline">
              Melhor IPTV Portugal 2026
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <h2 className="text-[24px] text-white">1 vs 2 vs 3 ligações</h2>
          <p className="mt-3 max-w-2xl text-[15px] text-slate">
            Escolher mal o número de ligações é a causa nº 1 de “o IPTV caiu” em casas com vários ecrãs — não é falha
            do player.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {connectionCompare.map((item) => (
              <article key={item.title} className="border border-line bg-deep p-6">
                <h3 className="text-[18px] text-white">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.5] text-slate">{item.body}</p>
                <p className="mt-4 text-[13px] text-muted">Melhor para: {item.bestFor}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-16 border border-line bg-surface p-8">
          <h2 className="text-[24px] text-white">O que está incluído ao comprar IPTV</h2>
          <ul className="mt-4 grid gap-2 text-[14px] text-slate sm:grid-cols-2">
            {[
              "Canais em direto (+45.000)",
              "Filmes e séries (VOD) (+200.000 filmes · +40.000 séries)",
              "Todos os eventos PPV e desporto premium",
              "Qualidade 4K / FHD / HD",
              "Guia TV (EPG) e Catch-up",
              "Compatível com Smart TV, app, Fire Stick e box",
              "Tecnologia anti-freeze",
              "Garantia de disponibilidade 99,9%",
              "Xtream Codes / M3U / MAG",
              "Ativação imediata",
              "VPN integrada e proteção da privacidade",
              "Canais adultos (opcional)",
              "Credenciais Xtream após pagamento",
              "Suporte 24/7 (email e WhatsApp)",
              "Teste 24h sob pedido + garantia de 7 dias (ver política)",
            ].map((item) => (
              <li key={item}>
                <span className="mr-2 text-white">—</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 text-[14px]">
            <Link href="/blog/teste-iptv-portugal" className="text-slate hover:text-white">
              Como funciona o teste IPTV →
            </Link>
            <Link href="/renew" className="text-slate hover:text-white">
              Renovar assinatura →
            </Link>
            <Link href="/installation-guides" className="text-slate hover:text-white">
              Instalar no dispositivo →
            </Link>
            <Link href="/why-us" className="text-slate hover:text-white">
              Porquê a PortugalIPTV →
            </Link>
          </div>
        </div>

        <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">IPTV 4K Portugal — o que os planos incluem</h2>
          <p>
            Os planos PortugalIPTV incluem qualidade até 4K quando o catálogo e a sua rede o permitem. “IPTV Portugal
            4K” não significa que todos os canais sejam Ultra HD o tempo todo: em desporto, FHD estável costuma ser a
            melhor aposta em Wi‑Fi doméstico. Para requisitos de fibra, player e expectativas reais, leia{" "}
            <Link href="/blog/iptv-4k-portugal" className="text-white underline-offset-4 hover:underline">
              IPTV 4K Portugal
            </Link>
            .
          </p>
          <p>
            Duas streams 4K em simultâneo pedem plano de 2+ ligações e margem de internet. Se a casa só tem um ecrã
            principal, comece com 1 ligação e valide a imagem antes de fazer upgrade.
          </p>
        </section>

        <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Buy IPTV Portugal — o fluxo real</h2>
          <p>
            “Buy IPTV Portugal” ou “iptv provider portugal” na pesquisa costuma significar: pagar online, receber login
            e instalar num player. Aqui o fluxo é: planos nesta página → checkout → email com URL/utilizador/password →
            guia de instalação. Não vendemos listas partilhadas em fóruns; vendemos acesso ao serviço PortugalIPTV com
            suporte.
          </p>
          <p>
            Já é cliente e só quer prolongar? Use{" "}
            <Link href="/renew" className="text-white underline-offset-4 hover:underline">
              Renovar
            </Link>{" "}
            — H1 e intenção diferentes desta página de compra.
          </p>
        </section>

        <div className="mt-16">
          <h2 className="mb-8 text-[24px] text-white">FAQ — comprar, preço e assinatura</h2>
          <FAQ items={commercialFaqs} />
        </div>

        <RelatedContent
          title="Antes de decidir"
          links={[
            {
              href: "/blog/melhor-iptv-portugal-2026",
              label: "Melhor IPTV Portugal 2026",
              description: "Critérios honestos antes de comprar.",
            },
            {
              href: "/blog/iptv-portugal-preco-planos",
              label: "Como ler o preço IPTV",
              description: "Educativo — compra fica nesta página.",
            },
            {
              href: "/blog/teste-iptv-portugal",
              label: "Teste IPTV Portugal",
              description: "24h + garantia 7 dias explicados.",
            },
            {
              href: "/channels",
              label: "Canais Sport TV e PT",
              description: "Confirme o catálogo.",
            },
            {
              href: "/blog/iptv-legal-portugal",
              label: "Lista IPTV Portugal grátis — riscos e legalidade",
              description: "Tecnologia vs. listas piratas.",
            },
            {
              href: "/blog/iptv-4k-portugal",
              label: "IPTV 4K Portugal",
              description: "Rede e qualidade real.",
            },
            {
              href: "/why-us",
              label: "Sobre a PortugalIPTV",
              description: "Diferenciação e suporte.",
            },
          ]}
        />
      </div>
    </>
  );
}
