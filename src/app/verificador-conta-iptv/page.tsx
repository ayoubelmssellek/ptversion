import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Verificador conta IPTV — validade e estado",
  description:
    "Como verificar se a conta IPTV Portugal está ativa: data de validade no player, renovação e contacto com o suporte PortugalIPTV.",
  path: "/verificador-conta-iptv",
});

const linkClass = "text-white underline-offset-4 hover:underline";

const pageFaqs = [
  {
    q: "Como sei se a minha conta IPTV expirou?",
    a: "No player (ex. Smarters), abra a secção da conta / subscrição. Se o catálogo ficou vazio, [renove](/renovar) ou contacte o suporte via [WhatsApp](/iptv-portugal-whatsapp).",
  },
  {
    q: "Porque não há um “verificador” automático com password?",
    a: "Por segurança: não pedimos a password Xtream num formulário público. Validação no player ou com o suporte. Login: [Xtream Codes](/blog/xtream-codes-portugal).",
  },
  {
    q: "O que faço se a conta está ativa mas não abre canais?",
    a: "Atualize a playlist ([atualizar lista M3U](/atualizar-lista-m3u)), veja [canais em falta](/blog/iptv-canais-em-falta) e [EPG não carrega](/blog/epg-nao-carrega).",
  },
];

export default function VerificadorContaPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <div className="section-shell py-16 md:py-24">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Verificador de conta", path: "/verificador-conta-iptv" },
          ]}
        />
        <p className="label">Ferramenta · IPTV Portugal</p>
        <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
          Verificador de conta IPTV — como confirmar o estado
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
          Pesquisas “verificador conta IPTV” pedem data de validade sem risco. Método seguro para clientes PortugalIPTV
          — sem pedir a password num site aberto. Ainda não é cliente? Compare{" "}
          <Link href="/precos" className={linkClass}>
            Preços
          </Link>{" "}
          ou peça o{" "}
          <Link href="/blog/teste-iptv-portugal" className={linkClass}>
            teste de 24 horas
          </Link>
          .
        </p>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">1) No player (mais rápido)</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Abra IPTV Smarters (ou o seu player) no dispositivo principal.</li>
            <li>Vá a definições / conta / subscrição.</li>
            <li>Confirme a data de expiração e se o login ainda responde.</li>
          </ol>
          <p>
            Login:{" "}
            <Link href="/blog/iptv-smarters-pro-portugal" className={linkClass}>
              guia Smarters / Xtream
            </Link>{" "}
            · campos:{" "}
            <Link href="/blog/xtream-codes-portugal" className={linkClass}>
              Xtream Codes Portugal
            </Link>
            . Apps:{" "}
            <Link href="/aplicacoes" className={linkClass}>
              aplicações
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">2) Renovar se a data estiver perto</h2>
          <p>
            Use{" "}
            <Link href="/renovar" className={linkClass}>
              Renovar assinatura
            </Link>{" "}
            com o email da compra ou o utilizador Xtream. Assim evita cair no intervalo do jogo. Alternativa:{" "}
            <Link href="/atualizar-lista-m3u" className={linkClass}>
              atualizar lista / migrar acesso
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
          <h2 className="text-[24px] text-white">3) Conta ativa mas catálogo estranho</h2>
          <p>
            Siga{" "}
            <Link href="/blog/iptv-canais-em-falta" className={linkClass}>
              canais em falta
            </Link>
            ,{" "}
            <Link href="/blog/epg-nao-carrega" className={linkClass}>
              EPG não carrega
            </Link>{" "}
            e{" "}
            <Link href="/blog/iptv-nao-funciona-buffering-portugal" className={linkClass}>
              buffering
            </Link>
            . Confirme expectativas em{" "}
            <Link href="/canais" className={linkClass}>
              Canais
            </Link>
            . Suporte:{" "}
            <Link href="/iptv-portugal-whatsapp" className={linkClass}>
              WhatsApp
            </Link>{" "}
            ou{" "}
            <Link href="/perguntas-frequentes" className={linkClass}>
              FAQ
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
            { href: "/renovar", label: "Renovar agora", description: "Prolongar a conta existente." },
            { href: "/atualizar-lista-m3u", label: "Atualizar lista / migrar", description: "Player ou URL." },
            { href: "/perguntas-frequentes", label: "FAQ IPTV Portugal", description: "Login, teste e suporte." },
            { href: "/iptv-portugal-whatsapp", label: "WhatsApp PortugalIPTV", description: "Falar com o suporte." },
            { href: "/conversor-m3u-xtream", label: "M3U ↔ Xtream", description: "Perceber formatos." },
            { href: "/precos", label: "Preços", description: "Nova compra ou upgrade." },
          ]}
        />
      </div>
    </>
  );
}
