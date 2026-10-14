import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { getGuide, guides } from "@/data/guides";
import { buildMetadata, faqJsonLd, itemListJsonLd } from "@/lib/seo";

/** Visible answer may wrap “Política de Reembolso”; schema uses the plain `pageFaqs` strings. */
function withRefundPolicyLink(answer: string) {
  const marker = "Política de Reembolso";
  const index = answer.indexOf(marker);
  if (index === -1) return answer;
  return (
    <>
      {answer.slice(0, index)}
      <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
        {marker}
      </Link>
      {answer.slice(index + marker.length)}
    </>
  );
}

export const metadata: Metadata = buildMetadata({
  title: "Guias de instalação IPTV — Smart TV, Fire Stick, Android…",
  description:
    "Guias de instalação IPTV por dispositivo: Smart TV, Fire Stick, Android, iPhone, MAG e PC. Passo a passo após escolher a app no hub PortugalIPTV.",
  path: "/guias-instalacao",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Aplicações", path: "/aplicacoes" },
  { name: "Guias de instalação", path: "/guias-instalacao" },
];

const pageFaqs = [
  {
    q: "Onde encontro o guia para o meu dispositivo?",
    a: "Nesta página: escolha Smart TV, Android, Fire Stick, iPhone/iPad, MAG ou Windows/PC e abra o guia correspondente. O passo a passo detalhado está em cada tutorial.",
  },
  {
    q: "Preciso de escolher uma aplicação antes de instalar?",
    a: "Sim — o player é software de terceiros. Use o hub de aplicações para perceber dispositivo vs app; depois volte aqui e abra o guia do aparelho.",
  },
  {
    q: "Que método de acesso devo utilizar?",
    a: "Na maioria dos players, o método recomendado é Xtream Codes (URL, utilizador e palavra-passe). Em boxes MAG use portal + MAC. M3U só quando o suporte indicar.",
  },
  {
    q: "Qual é a diferença entre Xtream e M3U?",
    a: "Xtream Codes é o login habitual com três campos. M3U é uma lista por URL — só use se o suporte enviar esse método. Não misture os dois tipos de login no mesmo ecrã.",
  },
  {
    q: "Como funciona a configuração numa MAG?",
    a: "MAG e muitos STB usam URL de portal e endereço MAC — não a interface Xtream das apps no telemóvel. Siga o guia MAG e peça ajuda ao suporte se precisar do portal correcto.",
  },
  {
    q: "Posso usar o teste de 24 horas?",
    a: "Sim. Pode pedir o teste de 24 horas ao suporte para validar dispositivo e rede antes de pagar. Após a compra, a garantia de 7 dias aplica-se conforme a Política de Reembolso.",
  },
  {
    q: "Quantas ligações posso utilizar?",
    a: "Os planos oferecem 1, 2 ou 3 ligações — ecrãs a reproduzir em simultâneo. Cada stream conta. Compare em Preços antes de instalar em vários aparelhos.",
  },
  {
    q: "Qual é a diferença entre Aplicações e estes guias?",
    a: "O hub de aplicações explica dispositivos e players. Esta página é o índice dos tutoriais passo a passo. Cada guia de dispositivo tem a instalação detalhada.",
  },
];

/** Hub card copy — slugs must exist in guides.ts. */
const deviceCards = [
  {
    slug: "smart-tv",
    label: "Smart TV",
    body: "Samsung, LG e Android TV / Google TV. Player habitual: app da loja da TV (por exemplo IPTV Smarters ou equivalente). Login: Xtream Codes quando a app o permitir. A disponibilidade exacta na loja varia com o modelo.",
    login: "Xtream Codes (ou método da app da loja)",
    cta: "Abrir guia Smart TV",
  },
  {
    slug: "android",
    label: "Android",
    body: "Telemóvel, tablet, Android TV e Google TV. Player habitual: IPTV Smarters na Play Store. O mesmo tipo de login Xtream serve no telemóvel e na TV.",
    login: "Xtream Codes",
    cta: "Abrir guia Android",
  },
  {
    slug: "firestick",
    label: "Fire Stick",
    body: "Fire Stick / Fire TV e boxes Android na HDMI. Players habituais: IPTV Smarters ou TiviMate. Prefira a Amazon Appstore; o guia não é um hub de APKs.",
    login: "Xtream Codes",
    cta: "Abrir guia Fire Stick",
  },
  {
    slug: "ios",
    label: "iPhone e iPad",
    body: "App Store com player compatível com Xtream (por exemplo IPTV Smarters). Apple TV só quando existir player adequado na região — se não, use Stick/Android TV na sala.",
    login: "Xtream Codes",
    cta: "Abrir guia iPhone e iPad",
  },
  {
    slug: "mag",
    label: "MAG",
    body: "Boxes MAG e STB compatíveis. Fluxo diferente das apps móveis: URL de portal + endereço MAC.",
    login: "Portal + MAC",
    cta: "Abrir guia MAG",
  },
  {
    slug: "windows",
    label: "Windows / PC",
    body: "Computador Windows ou macOS. Prefira um player com Xtream; VLC só como alternativa se o suporte enviar M3U. O PC conta como uma ligação.",
    login: "Xtream Codes (M3U se indicado)",
    cta: "Abrir guia Windows / PC",
  },
] as const;

function resolveCards() {
  return deviceCards.map((card) => {
    const guide = getGuide(card.slug);
    if (!guide) {
      throw new Error(`Missing guide for hub card: ${card.slug}`);
    }
    return { ...card, href: `/guias-instalacao/${guide.slug}` };
  });
}

export default function InstallationGuidesPage() {
  const cards = resolveCards();

  return (
    <div className="section-shell py-16 md:py-24">
      <JsonLd
        data={[
          faqJsonLd(pageFaqs),
          itemListJsonLd({
            name: "Guias de instalação IPTV por dispositivo",
            description:
              "Índice dos tutoriais passo a passo PortugalIPTV visíveis nesta página (não é um guia único).",
            path: "/guias-instalacao",
            items: cards.map((card) => ({ name: card.label })),
          }),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      {/* 1. Hero */}
      <p className="label">Tutoriais por aparelho</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Guias de instalação IPTV
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
        Escolha o seu dispositivo e abra o tutorial passo a passo. Para perceber a diferença entre serviço, app e
        aparelho — e que player usar — comece pelo{" "}
        <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
          hub de aplicações
        </Link>
        .
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#dispositivos" className="btn btn-solid">
          Escolher dispositivo
        </a>
        <Link href="/aplicacoes" className="btn btn-ghost">
          Ver aplicações
        </Link>
        <Link href="/precos" className="btn btn-ghost">
          Ver preços
        </Link>
      </div>
      <p className="mt-6 text-[13px] text-muted">
        Teste de 24 horas sob pedido · garantia 7 dias · suporte 24/7
      </p>

      {/* 2. Como funciona a instalação */}
      <section className="mt-14 max-w-3xl" aria-labelledby="como-funciona-heading">
        <h2 id="como-funciona-heading" className="text-[24px] text-white md:text-[28px]">
          Como funciona a instalação
        </h2>
        <p className="mt-4 text-[15px] leading-[1.6] text-slate">
          Visão geral — o detalhe de cada aparelho está no guia correspondente, não nesta página.
        </p>
        <ol className="mt-6 list-decimal space-y-3 pl-5 text-[15px] leading-[1.6] text-slate">
          <li>Escolha o dispositivo (Smart TV, Fire Stick, Android, iPhone, MAG ou PC).</li>
          <li>
            Instale um player compatível pela loja oficial — veja sugestões em{" "}
            <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
              Aplicações
            </Link>
            .
          </li>
          <li>
            Tenha as credenciais do plano (ou peça o teste de 24 horas). Obtenha o acesso em{" "}
            <Link href="/precos" className="text-white underline-offset-4 hover:underline">
              Preços
            </Link>
            .
          </li>
          <li>
            Introduza os dados: na maioria dos casos <strong className="text-white">Xtream Codes</strong>; em MAG use{" "}
            <strong className="text-white">portal + MAC</strong>; <strong className="text-white">M3U</strong> só se o
            suporte indicar.
          </li>
          <li>Aguarde o carregamento das categorias e fixe favoritos.</li>
          <li>Comece a ver — respeite o número de ligações do plano (1, 2 ou 3).</li>
        </ol>
      </section>

      {/* 3. Escolha o seu dispositivo */}
      <section className="mt-16" id="dispositivos" aria-labelledby="dispositivos-heading">
        <h2 id="dispositivos-heading" className="text-[24px] text-white md:text-[28px]">
          Escolha o seu dispositivo
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
          {guides.length} guias oficiais de instalação. Cada cartão abre o guia completo — sem listas M3U grátis nem
          APKs de fóruns.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <article key={card.slug} className="flex flex-col border border-line bg-deep p-6">
              <h3 className="text-[20px] text-white">{card.label}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.45] text-slate">{card.body}</p>
              <p className="mt-4 text-[12px] uppercase tracking-[0.35px] text-muted">Login: {card.login}</p>
              <Link
                href={card.href}
                className="mt-4 inline-block text-[14px] font-semibold text-white underline-offset-4 hover:underline"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Xtream / M3U / MAG — (section 4 device notes folded into cards) */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="login-heading">
        <h2 id="login-heading" className="text-[24px] text-white md:text-[28px]">
          Xtream Codes, M3U e portal MAG
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Xtream Codes</strong> — método principal: URL do servidor, utilizador e
            palavra-passe. É o que a maioria dos players usa após o email de activação.
          </li>
          <li>
            <strong className="text-white">M3U</strong> — só quando o suporte enviar ou indicar explicitamente. Não
            substitua Xtream por uma lista anónima da Internet.
          </li>
          <li>
            <strong className="text-white">Portal MAG</strong> — URL de portal + MAC. Diferente da UI “Xtream Codes API”
            das apps.{" "}
            <Link href="/guias-instalacao/mag" className="text-white underline-offset-4 hover:underline">
              Abrir guia MAG
            </Link>
            .
          </li>
        </ul>
        <p>
          Mais contexto sobre players:{" "}
          <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
            hub de aplicações
          </Link>
          .
        </p>
      </section>

      {/* 6. Antes de começar */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="antes-heading">
        <h2 id="antes-heading" className="text-[24px] text-white md:text-[28px]">
          Antes de começar
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Tenha um plano activo ou peça o <strong className="text-white">teste de 24 horas</strong> ao suporte.
          </li>
          <li>Saiba qual é o dispositivo e abra o guia certo nesta página.</li>
          <li>Guarde as credenciais do email (Xtream ou portal MAG).</li>
          <li>Use uma ligação à Internet estável — Wi‑Fi 5 GHz ou cabo na sala ajuda em HD/FHD.</li>
          <li>
            Respeite as <strong className="text-white">1, 2 ou 3 ligações</strong> do plano se for usar vários ecrãs.
          </li>
          <li>Instale o player pela loja oficial — evite APKs de fontes desconhecidas.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/precos" className="btn btn-ghost">
            Ver preços
          </Link>
          <Link href="/aplicacoes" className="btn btn-ghost">
            Ver aplicações
          </Link>
        </div>
      </section>

      {/* 7. Problemas comuns */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="problemas-heading">
        <h2 id="problemas-heading" className="text-[24px] text-white md:text-[28px]">
          Problemas comuns
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Dados inválidos</strong> — erro de digitação ou login M3U vs Xtream trocado.
          </li>
          <li>
            <strong className="text-white">Buffering</strong> — quase sempre rede; veja o checklist no blog.
          </li>
          <li>
            <strong className="text-white">Sem streams</strong> — plano inactivo ou ligações esgotadas.
          </li>
          <li>
            <strong className="text-white">APKs desconhecidos</strong> — evite; prefira a loja oficial e o suporte.
          </li>
        </ul>
        <p>
          <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
            FAQ geral
          </Link>
          {" · "}
          <Link
            href="/blog/iptv-nao-funciona-buffering-portugal"
            className="text-white underline-offset-4 hover:underline"
          >
            Buffering / IPTV não funciona
          </Link>
          {" · "}
          <Link href="/blog/iptv-smarters-pro-portugal" className="text-white underline-offset-4 hover:underline">
            Erros no Smarters
          </Link>
          .
        </p>
      </section>

      {/* 8. FAQ */}
      <section className="mt-16" aria-labelledby="faq-guides-heading">
        <h2 id="faq-guides-heading" className="text-[24px] text-white md:text-[28px]">
          Perguntas frequentes
        </h2>
        <div className="mt-6">
          <FAQ
            items={pageFaqs.map((item) => ({
              q: item.q,
              a: withRefundPolicyLink(item.a) as unknown as string,
            }))}
          />
        </div>
      </section>

      {/* 9. Continua a explorar */}
      <div className="mt-16">
        <RelatedContent
          title="Continua a explorar"
          links={[
            {
              href: "/aplicacoes",
              label: "Hub de aplicações",
              description: "Dispositivos, players e diferença serviço vs app.",
            },
            {
              href: "/precos",
              label: "Preços e planos",
              description: "Obter credenciais e escolher 1, 2 ou 3 ligações.",
            },
            {
              href: "/canais",
              label: "Catálogo de canais",
              description: "O que pode ver depois de instalar.",
            },
            {
              href: "/perguntas-frequentes",
              label: "FAQ geral",
              description: "Instalação, buffering e suporte.",
            },
            {
              href: "/o-que-e-iptv",
              label: "O que é IPTV",
              description: "Como funciona o serviço e o player.",
            },
            {
              href: "/sobre-nos",
              label: "Sobre nós",
              description: "Operação e transparência.",
            },
            {
              href: "/blog/iptv-smarters-pro-portugal",
              label: "IPTV Smarters Pro Portugal",
              description: "Login Xtream e erros comuns.",
            },
            {
              href: "/blog/iptv-android-portugal-como-instalar",
              label: "IPTV Android Portugal",
              description: "Instalar sem APKs duvidosos.",
            },
            {
              href: "/blog/iptv-box-portugal",
              label: "Box IPTV Portugal",
              description: "Fire Stick e Android box.",
            },
            {
              href: "/blog/iptv-nao-funciona-buffering-portugal",
              label: "Buffering / IPTV não funciona",
              description: "Checklist de rede e player.",
            },
          ]}
        />
      </div>

      {/* 10. Closing CTA */}
      <section className="mt-16 border border-line bg-surface p-8 md:p-10">
        <h2 className="text-[24px] text-white">Pronto para instalar?</h2>
        <p className="mt-3 max-w-2xl text-[15px] text-slate">
          Escolha o guia do seu dispositivo acima, ou obtenha o plano e as credenciais em Preços. Pode pedir o teste de
          24 horas ao suporte; após a compra conta com garantia de 7 dias e suporte 24/7.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#dispositivos" className="btn btn-solid">
            Escolher dispositivo
          </a>
          <Link href="/precos" className="btn btn-ghost">
            Ver planos
          </Link>
          <Link href="/aplicacoes" className="btn btn-ghost">
            Ver aplicações
          </Link>
        </div>
      </section>
    </div>
  );
}
