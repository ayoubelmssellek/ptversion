import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import TrialPromo from "@/components/TrialPromo";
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
      <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
        {marker}
      </Link>
      {answer.slice(index + marker.length)}
    </>
  );
}

export const metadata: Metadata = buildMetadata({
  title: "Perguntas frequentes IPTV Portugal",
  description:
    "Perguntas frequentes IPTV Portugal (PortugalIPTV): planos, teste 24h, instalação, Smart TV, Xtream, internet, desporto e suporte em português.",
  path: "/perguntas-frequentes",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Perguntas frequentes", path: "/perguntas-frequentes" },
];

/** Page-local FAQ hub — do not merge into /aplicacoes, /guias-instalacao or /canais FAQs. */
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
    a: "Os packs em destaque estão a €25, €45, €79 e €104, conforme duração e número de ligações (1, 2 ou 3). Compare na página de Preços — pagamento único, sem renovação automática surpresa.",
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
    a: "Não — pede ao suporte (WhatsApp ou email). Serve para validar dispositivo e rede antes de pagar. Passo a passo no artigo Teste IPTV Portugal.",
  },
  {
    q: "Onde peço o teste IPTV Portugal?",
    a: "No WhatsApp do site ou por email, com o dispositivo principal. O artigo Teste IPTV Portugal explica o que validar nas 24 horas e a diferença face à garantia de 7 dias.",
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
    a: "Não há renovação automática surpresa: o acesso termina no fim do período pago. Pode renovar em /renovar quando quiser. Reembolsos nos primeiros 7 dias seguem a Política de Reembolso.",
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
  {
    q: "Que internet preciso para IPTV em Portugal?",
    a: "Para HD, uma ligação estável perto de 10 Mbps por ecrã costuma bastar; para 4K, 25 Mbps ou mais no dispositivo de visionamento ajudam. Wi‑Fi 5 GHz ou cabo na sala reduz buffering. Checklist no artigo de buffering.",
  },
  {
    q: "Funciona fora de Portugal?",
    a: "Sim, desde que tenha internet válido e o plano ativo — útil para quem quer canais PT no estrangeiro. A experiência depende da rede local. Catálogo e expectativas em Canais.",
  },
  {
    q: "Preciso de VPN para usar o serviço?",
    a: "Na maioria das casas em Portugal, não. VPNs lentas ou mal configuradas podem piorar o stream. Só use VPN se o suporte o indicar. Mais contexto no artigo de buffering.",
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
    a: "As boxes MAG usam tipicamente URL de portal e endereço MAC — não a mesma interface Xtream das apps móveis. Siga o guia em /guias-instalacao/mag.",
  },
  {
    q: "Como instalar depois de comprar?",
    a: "Com o plano ativo e as credenciais, escolha o guia do seu dispositivo, instale um player compatível e introduza Xtream (ou portal MAG). Comece pelo hub de instalação.",
  },
];

const catalogo = [
  ...channelFaqs.slice(0, 2),
  {
    q: "Há Eleven Sports / desporto no IPTV Portugal?",
    a: "O catálogo inclui categorias de desporto (incluindo opções como Sport TV e outros canais conforme disponibilidade ativa). Confirme na página Canais e, para o uso diário, o artigo Sport TV IPTV Portugal.",
  },
  {
    q: "O que é o EPG?",
    a: "É o guia electrónico de programação no player: ajuda a ver o que está a passar e o que vem a seguir, quando o canal e o catálogo o incluem. Não afirmamos cobertura a 100% de todos os canais. Contexto em Canais.",
  },
  {
    q: "Há filmes e séries (VOD)?",
    a: "Sim — o catálogo inclui VOD (filmes e séries) além dos canais em direto. A disponibilidade exacta depende do catálogo ativo. Exemplos e categorias em Canais.",
  },
  {
    q: "Há catch-up (rever programas / gravações)?",
    a: "Quando o canal e o catálogo o incluem, muitos players mostram catch-up ou reposição a partir do EPG. Não garantimos catch-up em 100% dos canais — confirme no seu player após o login e pergunte ao suporte se um canal específico não tiver a opção.",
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

/** Quora/community intents — answer here, deep-dive on owner URLs (no duplicate “melhor” doorway pages). */
const escolher = [
  {
    q: "Qual é o melhor IPTV / melhor serviço / melhor fornecedor em Portugal?",
    a: "Não existe um único “melhor” para toda a gente. O melhor IPTV em Portugal (ou melhor serviço / fornecedor / provedor / subscrição) é o que passa o checklist da sua casa: rede, ligações, canais PT, instalação e suporte. Critérios sem ranking falso: artigo Melhor IPTV Portugal 2026. Para comprar: Preços.",
  },
  {
    q: "Qual é o melhor IPTV em Lisboa?",
    a: "Em Lisboa o critério é o mesmo que no resto do país: fibra/Wi‑Fi estável no ecrã, plano com as ligações certas e catálogo que usa. Não precisamos de uma página só para Lisboa — use o guia Melhor IPTV Portugal 2026 e valide com o teste de 24 horas na sua rede.",
  },
  {
    q: "Onde posso assinar IPTV em Portugal?",
    a: "Na PortugalIPTV compara planos e ligações em Preços, conclui o checkout no site oficial e recebe as credenciais após o pagamento. Evite pagar a perfis anónimos em redes sociais sem domínio e suporte claros.",
  },
  {
    q: "Como saber se um provedor de IPTV é confiável?",
    a: "Peça preços públicos, teste curto, política de reembolso, suporte real em português e domínio identificável. Desconfie de listas M3U grátis e de “nº 1” sem prova. Checklist: Melhor IPTV Portugal 2026; operação: Sobre nós; teste: Teste IPTV Portugal.",
  },
  {
    q: "IPTV precisa de antena?",
    a: "Não. IPTV usa a sua ligação à Internet e um player no dispositivo — não substitui nem exige antena de TV tradicional. Precisa de rede estável no ecrã (cabo ou Wi‑Fi 5 GHz ajuda).",
  },
  {
    q: "IPTV precisa de internet? Funciona com velocidade baixa?",
    a: "Sim, precisa de Internet. HD costuma pedir cerca de 10 Mbps estáveis por ecrã; 4K pede mais (cerca de 25 Mbps ou superior no dispositivo). Em redes fracas baixe a qualidade do stream. Detalhe: artigo de internet para IPTV e checklist de buffering.",
  },
  {
    q: "IPTV ou Netflix — o que escolher?",
    a: "Netflix (e afins) é sobretudo VOD sob pedido. IPTV junta canais em direto (notícias, Sport TV, grelha PT) com VOD no mesmo serviço. Muita gente usa os dois; se o que falta é desporto e canais portugueses em direto, IPTV cobre essa parte. Catálogo: Canais; planos: Preços.",
  },
  {
    q: "Qual a diferença entre apps IPTV grátis e um serviço pago?",
    a: "A app (Smarters, TiviMate, etc.) é só o leitor. Sem um serviço/subscrição com credenciais, a app não tem o seu catálogo. “IPTV grátis” costuma ser lista M3U instável — riscos e alternativas no artigo de IPTV legal / listas. Visão de apps: Aplicações.",
  },
  {
    q: "Onde encontrar listas de canais IPTV grátis?",
    a: "Não publicamos nem recomendamos listas M3U anónimas grátis. São instáveis e arriscadas. Se a intenção é experimentar, peça o teste de 24 horas ao suporte — não uma playlist de fórum. Contexto: artigo IPTV legal Portugal.",
  },
  {
    q: "Qual aparelho comprar para IPTV?",
    a: "Muitas casas usam a Smart TV ou um Fire Stick / box Android que já têm. Se vai comprar hardware, o artigo Box IPTV Portugal compara opções; a instalação fica nos guias por dispositivo.",
  },
];

const allForSchema = [
  ...gerais,
  ...legalidade,
  ...escolher,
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
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <section id={id} className="mt-14 scroll-mt-28">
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

      <p className="label">Ajuda PortugalIPTV</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Perguntas frequentes IPTV Portugal
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
        Respostas práticas sobre IPTV em Portugal com a PortugalIPTV: o que está incluído, planos e ligações, teste de
        24 horas, instalação com Xtream, internet, desporto e suporte em português. Para o catálogo use Canais; para
        comprar, Preços; para o trial, o artigo Teste IPTV Portugal.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <TrialPromo>
          <Link href="/blog/teste-iptv-portugal" className="btn btn-solid">
            Pedir / entender o teste 24h
          </Link>
        </TrialPromo>
        <Link href="/precos" className="btn btn-ghost">
          Ver planos e preços
        </Link>
        <Link href="/guias-instalacao" className="btn btn-ghost">
          Guias de instalação
        </Link>
        <Link href="/aplicacoes" className="btn btn-ghost">
          Aplicações compatíveis
        </Link>
        <Link href="/canais" className="btn btn-ghost">
          Canais disponíveis
        </Link>
      </div>

      <nav
        aria-label="Secções do FAQ"
        className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-slate"
      >
        <a href="#faq-geral" className="underline-offset-4 hover:text-white hover:underline">
          Geral
        </a>
        <a href="#faq-legalidade" className="underline-offset-4 hover:text-white hover:underline">
          Legalidade
        </a>
        <a href="#faq-escolher" className="underline-offset-4 hover:text-white hover:underline">
          Escolher e comparar
        </a>
        <a href="#faq-planos" className="underline-offset-4 hover:text-white hover:underline">
          Planos e teste
        </a>
        <a href="#faq-dispositivos" className="underline-offset-4 hover:text-white hover:underline">
          Dispositivos e internet
        </a>
        <a href="#faq-instalacao" className="underline-offset-4 hover:text-white hover:underline">
          Instalação
        </a>
        <a href="#faq-catalogo" className="underline-offset-4 hover:text-white hover:underline">
          Catálogo e problemas
        </a>
      </nav>

      <Section id="faq-geral" title="Geral e serviço" items={gerais} />
      <Section id="faq-legalidade" title="Legalidade e transparência" items={legalidade} />
      <Section id="faq-escolher" title="Escolher, comparar e mitos comuns" items={escolher} />
      <Section id="faq-planos" title="Planos, teste e garantia" items={planos} />
      <Section id="faq-dispositivos" title="Dispositivos, internet e apps" items={dispositivos} />
      <Section id="faq-instalacao" title="Instalação e credenciais" items={instalacao} />
      <Section id="faq-catalogo" title="Catálogo e problemas técnicos" items={catalogo} />

      <section className="mt-14 border border-line bg-surface p-8 md:p-10">
        <h2 className="text-[24px] text-white">Teste IPTV Portugal antes de pagar</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
          Se a sua dúvida é “posso experimentar?”, o caminho certo é o teste de 24 horas sob pedido — não uma lista M3U
          grátis. Explicamos o pedido, o que validar e a garantia de 7 dias após a compra.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/blog/teste-iptv-portugal" className="btn btn-solid">
            Ler: Teste IPTV Portugal
          </Link>
          <Link href="/precos" className="btn btn-ghost">
            Comparar planos
          </Link>
        </div>
      </section>

      <RelatedContent
        title="Continua a explorar"
        links={[
          {
            href: "/blog/melhor-iptv-portugal-2026",
            label: "Melhor IPTV Portugal 2026",
            description: "Critérios — serviço, fornecedor, provedor.",
          },
          {
            href: "/blog/teste-iptv-portugal",
            label: "Teste IPTV Portugal",
            description: "Como pedir 24h e o que validar.",
          },
          {
            href: "/aplicacoes",
            label: "Guia de aplicações",
            description: "Dispositivos, players e serviço vs app.",
          },
          {
            href: "/guias-instalacao",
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
          <Link href="/guias-instalacao" className="btn btn-ghost">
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
