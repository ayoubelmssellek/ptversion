import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Atualizar lista M3U IPTV Portugal",
  description:
    "Como atualizar lista M3U ou migrar para Xtream na PortugalIPTV: refresh no player, renovação e quando pedir novo acesso ao suporte.",
  path: "/atualizar-lista-m3u",
});

const linkClass = "text-white underline-offset-4 hover:underline";

const pageFaqs = [
  {
    q: "Como atualizar a lista M3U no player?",
    a: "Definições → Playlist → Atualizar / Reload, depois reinicie a app. Se usa Xtream, recarregue a conta — veja [Xtream Codes](/blog/xtream-codes-portugal).",
  },
  {
    q: "A PortugalIPTV envia M3U público?",
    a: "Não. O modelo principal é Xtream após [Preços](/precos). Listas anónimas: [riscos legais](/blog/iptv-legal-portugal).",
  },
];

export default function AtualizarListaM3uPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <div className="section-shell py-16 md:py-24">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Atualizar lista M3U", path: "/atualizar-lista-m3u" },
          ]}
        />
        <p className="label">Ferramenta · IPTV Portugal</p>
        <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
          Atualizar lista M3U — ou migrar para Xtream
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
          “Atualizar lista M3U” costuma significar refresh do catálogo ou novo acesso após renovação. Na PortugalIPTV, o
          caminho estável é Xtream — não caçar URLs em fóruns. Perceba formatos no{" "}
          <Link href="/conversor-m3u-xtream" className={linkClass}>
            conversor M3U ↔ Xtream
          </Link>{" "}
          e em{" "}
          <Link href="/blog/o-que-e-m3u" className={linkClass}>
            o que é M3U
          </Link>
          .
        </p>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Refresh no player</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Abra o player no ecrã principal.</li>
            <li>Atualize playlist / conta.</li>
            <li>
              Limpe cache se o EPG falhar —{" "}
              <Link href="/blog/epg-nao-carrega" className={linkClass}>
                EPG não carrega
              </Link>
              .
            </li>
            <li>
              Se a conta expirou:{" "}
              <Link href="/renovar" className={linkClass}>
                Renovar
              </Link>{" "}
              ou confirme estado no{" "}
              <Link href="/verificador-conta-iptv" className={linkClass}>
                verificador de conta
              </Link>
              .
            </li>
          </ol>
        </section>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Mudou de dispositivo?</h2>
          <p>
            Instale pelo guia em{" "}
            <Link href="/guias-instalacao" className={linkClass}>
              Instalação
            </Link>{" "}
            ou{" "}
            <Link href="/aplicacoes" className={linkClass}>
              Apps
            </Link>
            , com as mesmas credenciais. Canais em falta após mudar de TV:{" "}
            <Link href="/blog/iptv-canais-em-falta" className={linkClass}>
              checklist
            </Link>
            . Ajuda:{" "}
            <Link href="/iptv-portugal-whatsapp" className={linkClass}>
              WhatsApp
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">Evite “listas atualizadas” anónimas</h2>
          <p>
            URLs de fóruns mudam e falham no desporto. Leia{" "}
            <Link href="/blog/iptv-legal-portugal" className={linkClass}>
              IPTV legal / riscos
            </Link>
            . Entidade pública de referência em direito de autor (Portugal):{" "}
            <a href="https://www.igac.gov.pt/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              IGAC
            </a>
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
            { href: "/verificador-conta-iptv", label: "Verificar estado da conta", description: "Validade e sintomas." },
            { href: "/conversor-m3u-xtream", label: "Conversor M3U ↔ Xtream", description: "Formatos." },
            { href: "/blog/iptv-canais-em-falta", label: "Canais em falta", description: "Diagnóstico e correção." },
            { href: "/precos", label: "Comprar / mudar plano", description: "Nova duração ou ligações." },
            { href: "/renovar", label: "Renovar", description: "Clientes existentes." },
            { href: "/perguntas-frequentes", label: "FAQ", description: "Suporte geral." },
          ]}
        />
      </div>
    </>
  );
}
