import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { getWhatsAppIntl } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "IPTV Portugal WhatsApp — suporte PortugalIPTV",
  description:
    "Contactar PortugalIPTV por WhatsApp: teste 24h, planos, instalação e renovação. Suporte IPTV Portugal em português.",
  path: "/iptv-portugal-whatsapp",
});

const linkClass = "text-white underline-offset-4 hover:underline";

const pageFaqs = [
  {
    q: "O WhatsApp substitui a compra no site?",
    a: "Não. Planos públicos em [Preços](/precos). WhatsApp = teste, instalação, renovação — não listas M3U grátis ([riscos](/blog/iptv-legal-portugal)).",
  },
  {
    q: "O que devo escrever na primeira mensagem?",
    a: "Objetivo (teste 24h, login, renovação), dispositivo, e email da compra se já for cliente. Guia do teste: [teste IPTV Portugal](/blog/teste-iptv-portugal).",
  },
  {
    q: "Sou revendedor — é o mesmo WhatsApp?",
    a: "Sim, indique “revendedor” na mensagem. Página do programa: [Revendedores](/revendedores).",
  },
];

export default function IptvPortugalWhatsappPage() {
  const wa = `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(
    "Olá PortugalIPTV — preciso de ajuda (teste / instalação / renovação).",
  )}`;

  return (
    <>
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <div className="section-shell py-16 md:py-24">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "WhatsApp IPTV Portugal", path: "/iptv-portugal-whatsapp" },
          ]}
        />
        <p className="label">Contacto · IPTV Portugal</p>
        <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
          IPTV Portugal WhatsApp — falar com a PortugalIPTV
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
          Suporte em português para{" "}
          <Link href="/blog/teste-iptv-portugal" className={linkClass}>
            teste de 24 horas
          </Link>
          , instalação, planos e renovação. Não enviamos listas grátis — veja{" "}
          <Link href="/blog/iptv-legal-portugal" className={linkClass}>
            riscos das listas
          </Link>
          .
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={wa} className="btn btn-solid" target="_blank" rel="noopener noreferrer">
            Abrir WhatsApp
          </a>
          <Link href="/precos" className="btn btn-ghost">
            Ver planos
          </Link>
          <Link href="/blog/teste-iptv-portugal" className="btn btn-ghost">
            Como pedir o teste
          </Link>
          <Link href="/revendedores" className="btn btn-ghost">
            Revendedores
          </Link>
        </div>

        <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Quando usar o WhatsApp</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Pedir o{" "}
              <Link href="/blog/teste-iptv-portugal" className={linkClass}>
                teste de 24 horas
              </Link>{" "}
              antes de pagar
            </li>
            <li>
              Ajuda no primeiro login{" "}
              <Link href="/blog/xtream-codes-portugal" className={linkClass}>
                Xtream
              </Link>
            </li>
            <li>
              Confirmar ligações —{" "}
              <Link href="/blog/iptv-multiplos-dispositivos-portugal" className={linkClass}>
                vários dispositivos
              </Link>
            </li>
            <li>
              Renovação —{" "}
              <Link href="/renovar" className={linkClass}>
                /renovar
              </Link>{" "}
              ou{" "}
              <Link href="/verificador-conta-iptv" className={linkClass}>
                verificar conta
              </Link>
            </li>
          </ul>
          <p>
            Prefere ler primeiro?{" "}
            <Link href="/perguntas-frequentes" className={linkClass}>
              FAQ IPTV Portugal
            </Link>
            ,{" "}
            <Link href="/guias-instalacao" className={linkClass}>
              guias de instalação
            </Link>{" "}
            e{" "}
            <Link href="/aplicacoes" className={linkClass}>
              Apps
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <h2 className="mb-6 text-[24px] text-white">Perguntas frequentes</h2>
          <FAQ items={pageFaqs} />
        </section>

        <RelatedContent
          title="Continuar"
          links={[
            { href: "/precos", label: "Comprar IPTV Portugal", description: "Planos e checkout." },
            { href: "/blog/teste-iptv-portugal", label: "Teste IPTV Portugal", description: "O que validar em 24h." },
            { href: "/verificador-conta-iptv", label: "Estado da conta", description: "Validade e renovação." },
            { href: "/revendedores", label: "Revendedores", description: "Programa B2B." },
            { href: "/sobre-nos", label: "Sobre nós", description: "Como operamos." },
            { href: "/perguntas-frequentes", label: "FAQ", description: "Respostas rápidas." },
          ]}
        />
      </div>
    </>
  );
}
