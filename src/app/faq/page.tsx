import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { site } from "@/data/content";
import { channelFaqs } from "@/data/channels-page";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

/** Visible answer may wrap “Política de Reembolso”; schema uses the plain FAQ strings. */
function withRefundPolicyLink(answer: string) {
  const marker = "Política de Reembolso";
  const index = answer.indexOf(marker);
  if (index === -1) return answer;
  return (
    <>
      {answer.slice(0, index)}
      <Link href="/refund-policy" className="text-white underline-offset-4 hover:underline">
        {marker}
      </Link>
      {answer.slice(index + marker.length)}
    </>
  );
}

export const metadata: Metadata = buildMetadata({
  title: "Perguntas frequentes IPTV Portugal — FAQ | PortugalIPTV",
  description:
    "FAQ IPTV Portugal: instalação, dispositivos, planos (€25–€104), teste de 24 horas, garantia de 7 dias e suporte 24/7. Respostas da PortugalIPTV.",
  path: "/faq",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "FAQ", path: "/faq" },
];

/** Page-local FAQ hub — do not merge into /apps, /installation-guides or /canais FAQs. */
const gerais = [
  {
    q: "O que é a PortugalIPTV?",
    a: "É um serviço de IPTV em Portugal: compra um plano, recebe credenciais e vê canais em direto, desporto e VOD num player no dispositivo que já tem. Para a definição da tecnologia, leia O que é IPTV.",
  },
  {
    q: "O que está incluído?",
    a: "Canais em direto (incluindo PT e desporto conforme o catálogo ativo), filmes e séries on demand, EPG quando disponível no canal, e qualidade até 4K consoante a rede e o dispositivo. Exemplos em Canais.",
  },
  {
    q: "PortugalIPTV é a mesma coisa que a app?",
    a: "Não. A PortugalIPTV é o serviço/subscrição. A app (player) é software de terceiros usado para aceder ao catálogo — não é automaticamente propriedade da PortugalIPTV. Escolha de dispositivo e player em Aplicações.",
  },
  {
    q: "Como contacto o suporte?",
    a: `Por email (${site.email}) ou WhatsApp a partir do website. Suporte 24/7 em português para compra, instalação e renovação.`,
  },
];

const legalidade = [
  {
    q: "IPTV é legal em Portugal?",
    a: "A tecnologia IPTV em si não responde sozinha à pergunta — importa a origem dos conteúdos, o licenciamento e a forma de uso. Não garantimos legalidade absoluta de qualquer conteúdo. Leia o artigo sobre IPTV legal em Portugal e os Termos de Serviço.",
  },
  {
    q: "Porque não usam listas M3U grátis?",
    a: "Operamos um serviço pago com credenciais privadas e suporte. Listas M3U anónimas ou “grátis” são instáveis e arriscadas — e fora do nosso modelo. Contexto no artigo sobre listas e legalidade.",
  },
  {
    q: "Vi discussões online — o que validar?",
    a: "Peça transparência de preços, teste curto, política de reembolso, canais de suporte reais e evite listas M3U anónimas. Sobre nós explica como operamos — sem inventar avaliações de terceiros.",
  },
];

const planos = [
  {
    q: "Quanto custam os planos?",
    a: "Os packs em destaque estão a €25, €45, €89 e €104, conforme duração e número de ligações (1, 2 ou 3). Compare na página de Preços — pagamento único, sem renovação automática surpresa.",
  },
  {
    q: "Como escolho o número de ligações?",
    a: "1 ligação: um ecrã de cada vez. 2 ligações: dois ecrãs em simultâneo (por exemplo sala + telemóvel). 3 ligações: pack familiar para várias TVs. Cada stream (direto ou VOD) conta. Detalhe em Preços.",
  },
  {
    q: "Existe teste?",
    a: "Sim. Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Não é IPTV grátis ilimitado.",
  },
  {
    q: "O teste de 24 horas é automático?",
    a: "Não — pede ao suporte (WhatsApp ou email). Serve para validar dispositivo e rede antes de pagar.",
  },
  {
    q: "Há garantia de reembolso?",
    a: "Após a compra, aplica-se a garantia de satisfação de 7 dias nos termos da Política de Reembolso.",
  },
  {
    q: "Como compro e recebo o acesso?",
    a: "Escolha o plano em Preços, conclua o checkout e siga as instruções após o pagamento. Recebe as credenciais para configurar no player. O suporte ajuda se precisar — sem prometer tempos de ativação fixos.",
  },
  {
    q: "Como cancelo ou renovo?",
    a: "Não há renovação automática surpresa: o acesso termina no fim do período pago. Pode renovar em /renew quando quiser. Reembolsos nos primeiros 7 dias seguem a Política de Reembolso.",
  },
];

const dispositivos = [
  {
    q: "Em que dispositivos funciona?",
    a: "Smart TV, Fire Stick, Android (telemóvel/box), iPhone/iPad, boxes MAG e PC (Windows; o guia Windows também cobre macOS). Visão geral em Aplicações.",
  },
  {
    q: "Qual app devo usar?",
    a: "Depende do dispositivo. Em Android e em muitas Smart TVs, IPTV Smarters (ou equivalente com Xtream) é comum; em Android TV/Fire Stick, TiviMate também é popular. São apps de terceiros. Orientação em Aplicações.",
  },
  {
    q: "Preciso de hardware especial?",
    a: "Não. Use a Smart TV, Fire Stick, box Android, telemóvel ou PC que já tem. Uma ligação estável melhora a experiência em HD/4K.",
  },
];

const instalacao = [
  {
    q: "Onde estão os tutoriais?",
    a: "No hub de guias de instalação — Smart TV, Android, Fire Stick, iOS, MAG e Windows/PC. Aplicações resume dispositivos e players; os guias têm o passo a passo.",
  },
  {
    q: "O que são Xtream Codes?",
    a: "É o método de login principal na PortugalIPTV: URL do servidor, utilizador e palavra-passe no player. Detalhe de orientação em Aplicações e nos guias de instalação.",
  },
  {
    q: "Quando uso M3U?",
    a: "Só quando o suporte indicar explicitamente e fornecer a lista. O método recomendado é Xtream Codes — M3U não é o fluxo por defeito.",
  },
  {
    q: "Como funciona a MAG?",
    a: "As boxes MAG usam tipicamente URL de portal e endereço MAC — não a mesma interface Xtream das apps móveis. Siga o guia em /installation-guides/mag.",
  },
  {
    q: "Como instalar depois de comprar?",
    a: "Com o plano ativo e as credenciais, escolha o guia do seu dispositivo, instale um player compatível e introduza Xtream (ou portal MAG). Comece pelo hub de instalação.",
  },
];

const catalogo = [
  ...channelFaqs.slice(0, 2),
  {
    q: "O que é o EPG?",
    a: "É o guia electrónico de programação no player: ajuda a ver o que está a passar e o que vem a seguir, quando o canal e o catálogo o incluem. Não afirmamos cobertura a 100% de todos os canais. Contexto em Canais.",
  },
  {
    q: "Há filmes e séries (VOD)?",
    a: "Sim — o catálogo inclui VOD (filmes e séries) além dos canais em direto. A disponibilidade exacta depende do catálogo ativo. Exemplos e categorias em Canais.",
  },
  {
    q: "Porque faz buffering?",
    a: "Quase sempre é rede: Wi‑Fi congestionado, distância do router ou poucos Mbps no ecrã. Passe para 5 GHz se possível, baixe de 4K para FHD e veja o checklist no artigo de buffering.",
  },
  {
    q: "Login inválido ou sem streams — o que fazer?",
    a: "Confirme URL, utilizador e password (sem espaços a mais) e que está em Xtream Codes, não M3U por engano. Sem streams pode ser plano inativo ou ligações esgotadas. Login Smarters no blog; instalação Android no guia correspondente.",
  },
];

const allForSchema = [
  ...gerais,
  ...legalidade,
  ...planos,
  ...dispositivos,
  ...instalacao,
  ...catalogo,
];

function withVisibleLinks(items: { q: string; a: string }[]) {
  return items.map((item) => ({
    q: item.q,
    a: withRefundPolicyLink(item.a) as unknown as string,
  }));
}

function Section({
  title,
  items,
}: {
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <section className="mt-14">
      <h2 className="text-[24px] text-white">{title}</h2>
      <div className="mt-6">
        <FAQ items={withVisibleLinks(items)} />
      </div>
    </section>
  );
}

export default function FaqPage() {
  return (
    <div className="section-shell py-16 md:py-24">
      <JsonLd data={faqJsonLd(allForSchema)} />
      <Breadcrumbs items={breadcrumbItems} />

      <p className="label">Ajuda</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Perguntas frequentes — IPTV Portugal
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
        Respostas curtas sobre o serviço PortugalIPTV: planos, teste de 24 horas, dispositivos, instalação e suporte.
        Para o catálogo use Canais; para comprar, Preços; para players e tutoriais, Aplicações e Guias de instalação.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/apps" className="btn btn-ghost">
          Ver aplicações compatíveis
        </Link>
        <Link href="/installation-guides" className="btn btn-ghost">
          Guias de instalação
        </Link>
        <Link href="/precos" className="btn btn-solid">
          Consultar os nossos planos
        </Link>
        <Link href="/canais" className="btn btn-ghost">
          Ver os canais disponíveis
        </Link>
      </div>

      <Section title="Geral e serviço" items={gerais} />
      <Section title="Legalidade e transparência" items={legalidade} />
      <Section title="Planos, teste e garantia" items={planos} />
      <Section title="Dispositivos e aplicações" items={dispositivos} />
      <Section title="Instalação e credenciais" items={instalacao} />
      <Section title="Catálogo e problemas técnicos" items={catalogo} />

      <RelatedContent
        title="Continua a explorar"
        links={[
          {
            href: "/apps",
            label: "Guia de aplicações",
            description: "Dispositivos, players e serviço vs app.",
          },
          {
            href: "/installation-guides",
            label: "Guias de instalação",
            description: "Tutoriais por dispositivo, passo a passo.",
          },
          {
            href: "/precos",
            label: "Planos e pagamento",
            description: "Preços públicos e número de ligações.",
          },
          {
            href: "/canais",
            label: "Catálogo de canais",
            description: "Canais PT, desporto e categorias.",
          },
          {
            href: "/o-que-e-iptv",
            label: "Como funciona o IPTV",
            description: "Definição e requisitos básicos.",
          },
          {
            href: "/sobre-nos",
            label: "Sobre a PortugalIPTV",
            description: "Operação, suporte e transparência.",
          },
          {
            href: "/blog/iptv-nao-funciona-buffering-portugal",
            label: "IPTV não funciona / buffering",
            description: "Checklist de rede e qualidade.",
          },
          {
            href: "/blog/iptv-legal-portugal",
            label: "Listas grátis e M3U — riscos",
            description: "Porquê evitar listas anónimas.",
          },
        ]}
      />

      <section className="mt-16 border border-line bg-surface p-8 md:p-10">
        <h2 className="text-[24px] text-white">Ainda precisa de ajuda?</h2>
        <p className="mt-3 max-w-2xl text-[15px] text-slate">
          Contacte-nos por email ({site.email}) ou WhatsApp a partir do website. Conheça também a operação em{" "}
          <Link href="/sobre-nos" className="text-white underline-offset-4 hover:underline">
            Sobre nós
          </Link>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-ghost">
            Enviar email
          </a>
          <Link href="/installation-guides" className="btn btn-ghost">
            Abrir guias de instalação
          </Link>
          <Link href="/o-que-e-iptv" className="btn btn-ghost">
            Descobrir como funciona o IPTV
          </Link>
          <Link href="/blog/iptv-legal-portugal" className="btn btn-ghost">
            Listas grátis e M3U — riscos
          </Link>
        </div>
      </section>
    </div>
  );
}
