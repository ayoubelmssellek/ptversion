import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { site } from "@/data/content";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { getWhatsAppIntl } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Revendedor IPTV Portugal — painel e créditos",
  description:
    "Seja revendedor IPTV Portugal com a PortugalIPTV: créditos, ativação para clientes, suporte em português. Peça condições de revenda por WhatsApp.",
  path: "/revendedores",
});

const linkClass = "text-white underline-offset-4 hover:underline";

const pageFaqs = [
  {
    q: "O que é ser revendedor IPTV Portugal?",
    a: "Modelo B2B: créditos/linhas para ativar clientes finais, com margem sua. Diferente do plano doméstico em [Preços](/precos).",
  },
  {
    q: "Os preços de revenda estão no site?",
    a: "Sob pedido — volume e tipo de linhas. Contacte [WhatsApp](/iptv-portugal-whatsapp) ou email com zona em Portugal e volume estimado.",
  },
  {
    q: "Posso revender o plano que comprei em Preços?",
    a: "Não. Planos em [Preços](/precos) são domésticos. Revenda = este programa. Ver também [Termos](/termos).",
  },
  {
    q: "Há suporte para os meus clientes?",
    a: "Ajudamos na ativação técnica. Você é o contacto comercial. Guias úteis para clientes: [Apps](/aplicacoes) e [Instalação](/guias-instalacao).",
  },
];

export default function RevendedoresPage() {
  const wa = `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(
    [
      "Olá PortugalIPTV — quero informação de REVENDEDOR IPTV Portugal.",
      "",
      "• Zona / cidade:",
      "• Volume estimado (clientes/mês):",
      "• Já tenho experiência a revender? (sim/não)",
    ].join("\n"),
  )}`;

  return (
    <>
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <div className="section-shell py-16 md:py-24">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Revendedores", path: "/revendedores" },
          ]}
        />
        <p className="label">B2B · IPTV Portugal</p>
        <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
          Revendedor IPTV Portugal — PortugalIPTV
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
          Programa para quem quer revender IPTV em Portugal: créditos, ativação e apoio em português. Mercado pt-PT —
          não é portal de listas M3U grátis (
          <Link href="/blog/iptv-legal-portugal" className={linkClass}>
            riscos das listas
          </Link>
          ). Cliente final? Vá a{" "}
          <Link href="/precos" className={linkClass}>
            Preços
          </Link>
          .
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={wa} className="btn btn-solid" target="_blank" rel="noopener noreferrer">
            Pedir condições no WhatsApp
          </a>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Revendedor IPTV Portugal")}`}
            className="btn btn-ghost"
          >
            Email {site.email}
          </a>
          <Link href="/precos" className="btn btn-ghost">
            Sou cliente final — ver preços
          </Link>
          <Link href="/iptv-portugal-whatsapp" className="btn btn-ghost">
            Página WhatsApp
          </Link>
        </div>

        <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Para quem é</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Lojas / técnicos que instalam Smart TV e Fire Stick — veja{" "}
              <Link href="/aplicacoes" className={linkClass}>
                Apps
              </Link>{" "}
              e{" "}
              <Link href="/guias-instalacao" className={linkClass}>
                guias
              </Link>
            </li>
            <li>Revendedores que querem créditos com suporte em português</li>
            <li>Quem precisa de ativação estável — não “lista do dia”</li>
          </ul>
        </section>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">O que pedimos no primeiro contacto</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Zona em Portugal (ou diáspora com foco TV portuguesa — hub:{" "}
              <Link href="/blog/ver-tv-portuguesa-no-estrangeiro" className={linkClass}>
                TV no estrangeiro
              </Link>
              )
            </li>
            <li>Volume estimado de ativações por mês</li>
            <li>Se já usa painel / créditos noutro fornecedor</li>
            <li>Dispositivos que mais instala (Stick, Samsung, LG…)</li>
          </ol>
          <p>
            Com isso enviamos condições. Clientes finais:{" "}
            <Link href="/precos" className={linkClass}>
              Preços
            </Link>
            ,{" "}
            <Link href="/perguntas-frequentes" className={linkClass}>
              FAQ
            </Link>{" "}
            e{" "}
            <Link href="/canais" className={linkClass}>
              Canais
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Revenda vs plano doméstico</h2>
          <p>
            <strong className="text-white">Plano em Preços:</strong> uma casa, 1–3 ligações — ver também{" "}
            <Link href="/pack-familia" className={linkClass}>
              Pack Família
            </Link>
            .
          </p>
          <p>
            <strong className="text-white">Revendedor:</strong> créditos para vários clientes, margem sua. Partilhar um
            login doméstico não é revenda — viola os{" "}
            <Link href="/termos" className={linkClass}>
              Termos
            </Link>{" "}
            e a{" "}
            <Link href="/politica-de-reembolso" className={linkClass}>
              Política de Reembolso
            </Link>
            . Contexto:{" "}
            <Link href="/sobre-nos" className={linkClass}>
              Sobre nós
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <h2 className="mb-6 text-[24px] text-white">Perguntas de revendedores</h2>
          <FAQ items={pageFaqs} />
        </section>

        <div className="mt-14 flex flex-col justify-between gap-6 border border-line bg-surface px-6 py-8 md:flex-row md:items-center md:px-10">
          <div>
            <h2 className="text-[24px] text-white md:text-[28px]">Pronto para revender?</h2>
            <p className="mt-2 max-w-xl text-[14px] text-slate">
              WhatsApp com “revendedor” na mensagem — ou use a página{" "}
              <Link href="/iptv-portugal-whatsapp" className={linkClass}>
                IPTV Portugal WhatsApp
              </Link>
              .
            </p>
          </div>
          <a href={wa} className="btn btn-solid shrink-0" target="_blank" rel="noopener noreferrer">
            Abrir WhatsApp
          </a>
        </div>

        <RelatedContent
          title="Também útil"
          links={[
            { href: "/iptv-portugal-whatsapp", label: "WhatsApp IPTV Portugal", description: "Contacto geral." },
            { href: "/aplicacoes", label: "Apps e dispositivos", description: "O que os clientes instalam." },
            { href: "/guias-instalacao", label: "Guias de instalação", description: "Passo a passo." },
            { href: "/sobre-nos", label: "Sobre a PortugalIPTV", description: "Como operamos." },
            { href: "/precos", label: "Preços cliente final", description: "Não é grelha B2B." },
            { href: "/perguntas-frequentes", label: "FAQ", description: "Dúvidas gerais." },
          ]}
        />
      </div>
    </>
  );
}
