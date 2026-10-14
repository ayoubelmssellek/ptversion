import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import M3uXtreamExplainer from "@/components/tools/M3uXtreamExplainer";

export const metadata: Metadata = buildMetadata({
  title: "Conversor M3U ↔ Xtream — IPTV Portugal",
  description:
    "M3U vs Xtream Codes em IPTV Portugal: o que é cada formato, quando usar, e como a PortugalIPTV entrega login Xtream — sem listas M3U grátis.",
  path: "/conversor-m3u-xtream",
});

const linkClass = "text-white underline-offset-4 hover:underline";

const pageFaqs = [
  {
    q: "O que é M3U no IPTV?",
    a: "M3U (ou M3U8) é um ficheiro/URL de playlist com linhas que apontam para streams. Detalhe: [o que é M3U](/blog/o-que-e-m3u). Referência técnica: [Wikipedia — M3U](https://pt.wikipedia.org/wiki/M3U).",
  },
  {
    q: "O que são Xtream Codes?",
    a: "São três campos — URL do servidor, utilizador e password. Guia: [Xtream Codes Portugal](/blog/xtream-codes-portugal). Login no player: [IPTV Smarters Pro](/blog/iptv-smarters-pro-portugal).",
  },
  {
    q: "Este conversor dá listas IPTV grátis?",
    a: "Não. Explicamos formatos da sua playlist. Não publicamos dumps. Riscos: [IPTV legal / listas](/blog/iptv-legal-portugal).",
  },
  {
    q: "Como obtenho Xtream na PortugalIPTV?",
    a: "Após o pagamento em [Preços](/precos), recebe as credenciais por email. Instale pelo guia em [Instalação](/guias-instalacao).",
  },
];

export default function ConversorM3uXtreamPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <div className="section-shell py-16 md:py-24">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Conversor M3U ↔ Xtream", path: "/conversor-m3u-xtream" },
          ]}
        />
        <p className="label">Ferramenta · IPTV Portugal</p>
        <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
          Conversor M3U ↔ Xtream — perceber os formatos
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
          Quem pesquisa “conversor M3U Xtream” quer ligar o player sem erros. Aqui explica-se a diferença e um leitor
          simples da <strong className="text-white">sua</strong> playlist — não um repositório de listas grátis. Veja
          também{" "}
          <Link href="/blog/o-que-e-m3u" className={linkClass}>
            o que é M3U
          </Link>{" "}
          e{" "}
          <Link href="/blog/xtream-codes-portugal" className={linkClass}>
            Xtream Codes
          </Link>
          .
        </p>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">M3U vs Xtream Codes</h2>
          <p>
            <strong className="text-white">M3U:</strong> uma URL ou ficheiro com entradas de canais. Formato descrito na{" "}
            <a href="https://pt.wikipedia.org/wiki/M3U" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Wikipedia (M3U)
            </a>
            . Útil quando o suporte envia um link HTTPS privado.
          </p>
          <p>
            <strong className="text-white">Xtream:</strong> login com três campos. Fluxo padrão na PortugalIPTV — tutorial{" "}
            <Link href="/blog/iptv-smarters-pro-portugal" className={linkClass}>
              IPTV Smarters Pro
            </Link>{" "}
            e{" "}
            <Link href="/blog/xtream-codes-portugal" className={linkClass}>
              Xtream Codes Portugal
            </Link>
            .
          </p>
          <p>
            Riscos de listas públicas:{" "}
            <Link href="/blog/iptv-legal-portugal" className={linkClass}>
              lista IPTV / legalidade
            </Link>
            . Em Portugal, direito de autor no digital:{" "}
            <a href="https://www.igac.gov.pt/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              IGAC
            </a>
            .
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-[24px] text-white">Leitor educativo (cole a sua playlist)</h2>
          <p className="mt-3 max-w-2xl text-[15px] text-slate">
            Cole linhas M3U que já sejam suas (ex. export do player). A ferramenta conta entradas e mostra se parece
            playlist — tudo no seu browser, sem enviar para o nosso servidor. Depois do refresh:{" "}
            <Link href="/atualizar-lista-m3u" className={linkClass}>
              atualizar lista M3U
            </Link>
            .
          </p>
          <div className="mt-6">
            <M3uXtreamExplainer />
          </div>
        </section>

        <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Como a PortugalIPTV entrega o acesso</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              Escolha o plano em{" "}
              <Link href="/precos" className={linkClass}>
                Preços
              </Link>{" "}
              (ou{" "}
              <Link href="/pack-trimestral" className={linkClass}>
                Pack Trimestral
              </Link>
              ).
            </li>
            <li>Receba Xtream por email após pagamento.</li>
            <li>
              Instale pelo guia em{" "}
              <Link href="/guias-instalacao" className={linkClass}>
                Instalação
              </Link>{" "}
              ou hub{" "}
              <Link href="/aplicacoes" className={linkClass}>
                Apps
              </Link>
              .
            </li>
            <li>
              Se a conta falhar depois:{" "}
              <Link href="/verificador-conta-iptv" className={linkClass}>
                verificar conta
              </Link>{" "}
              ou{" "}
              <Link href="/iptv-portugal-whatsapp" className={linkClass}>
                WhatsApp
              </Link>
              .
            </li>
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="mb-6 text-[24px] text-white">Perguntas frequentes</h2>
          <FAQ items={pageFaqs} />
        </section>

        <RelatedContent
          title="Continuar"
          links={[
            { href: "/precos", label: "Comprar IPTV Portugal", description: "Planos e checkout." },
            { href: "/verificador-conta-iptv", label: "Verificar conta / validade", description: "Estado do plano." },
            { href: "/blog/o-que-e-m3u", label: "O que é M3U", description: "Explicação do formato." },
            { href: "/atualizar-lista-m3u", label: "Atualizar lista M3U", description: "Refresh e renovação." },
            { href: "/blog/xtream-codes-portugal", label: "Xtream Codes", description: "Os 3 campos." },
            { href: "/perguntas-frequentes", label: "FAQ IPTV Portugal", description: "Dúvidas gerais." },
          ]}
        />
      </div>
    </>
  );
}
