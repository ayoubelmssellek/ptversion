import {
  getFamilyPlanCompare,
  getFamilyPlanPrice,
  getPlans,
} from "@/lib/plan-pricing";
import { planFeatures } from "@/data/content";

export type PackSlug = "trimestral" | "basico" | "premium" | "familia";

export type PackDefinition = {
  slug: PackSlug;
  path: `/${string}`;
  /** Checkout plan id accepted by resolvePlan */
  planId: string;
  connections: 1 | 2 | 3;
  name: string;
  shortName: string;
  /** SEO title without brand suffix (buildMetadata adds | PortugalIPTV when needed) */
  seoTitle: string;
  seoDescription: string;
  h1: string;
  eyebrow: string;
  durationLabel: string;
  pricePeriodLabel: string;
  intro: string;
  forWhom: string;
  /** Extra H2 sections for SEO depth (title + body). */
  depthSections?: { title: string; body: string }[];
  valuePoints: string[];
  faqs: { q: string; a: string }[];
  getPrice: () => number;
  getCompare: () => number | null;
  monthlyApprox: () => string;
};

function onePlan(id: string) {
  return getPlans().one.find((p) => p.id === id)!;
}

function twoPlan(id: string) {
  return getPlans().two.find((p) => p.id === id)!;
}

/** Shared catalogue bullets — same verified list as Pricing / checkout. */
export const packIncludes = planFeatures;

/**
 * P1 pack → live SKU map (Phase 4 locked).
 * Prices always read from plan-pricing helpers (env-overridable).
 */
export const packs: Record<PackSlug, PackDefinition> = {
  trimestral: {
    slug: "trimestral",
    path: "/pack-trimestral",
    planId: "3m",
    connections: 1,
    name: "Pack Trimestral",
    shortName: "Trimestral",
    seoTitle: "Pack Trimestral IPTV — 3 meses Portugal",
    seoDescription:
      "Pack Trimestral IPTV Portugal: 3 meses, 1 ligação, pagamento único. Experimente canais PT e desporto sem compromisso anual. Teste 24h e suporte em português.",
    h1: "Pack Trimestral IPTV — 3 meses · 1 ligação",
    eyebrow: "Pack Trimestral IPTV · compromisso curto",
    durationLabel: "3 meses",
    pricePeriodLabel: "/ 3 meses",
    intro:
      "O Pack Trimestral IPTV da PortugalIPTV é a opção de compromisso curto: três meses de serviço com uma ligação em simultâneo. Serve para validar a rede, o player e o catálogo em Portugal antes de um plano anual — pagamento único, sem renovação automática surpresa.",
    forWhom:
      "Para quem quer um único ecrã principal (Smart TV ou Fire Stick na sala) e prefere pagar um trimestre em vez de um ano completo. Se mais tarde precisar de sala + quarto, compare o Pack Premium (2 ligações) ou a grelha completa em Preços.",
    depthSections: [
      {
        title: "Porquê escolher o Pack Trimestral IPTV",
        body: "É o encaixe certo quando ainda não quer um ano fechado: tempo suficiente para noites de desporto e rotina diária, com o mesmo catálogo dos outros planos pagos. Ideal depois do teste de 24 horas — ou em vez de um mensal se já sabe que vai usar o serviço durante a época.",
      },
      {
        title: "Como encomendar e ativar",
        body: "Compare o preço nesta página, peça o teste 24h no WhatsApp se ainda não validou a rede, ou avance para o checkout. Após o pagamento recebe as credenciais Xtream e segue o guia do seu dispositivo. Dúvidas gerais: FAQ IPTV Portugal; renovação futura em /renovar ou novo checkout.",
      },
    ],
    valuePoints: [
      "Duração: 3 meses — menor compromisso do que o anual",
      "Ligações: 1 stream em simultâneo",
      "Mesmo catálogo e funções do serviço (ver lista abaixo)",
      "Pagamento único do período — sem renovação automática surpresa",
      "Teste de 24 horas sob pedido ao suporte antes de pagar",
      "Garantia de 7 dias conforme a Política de Reembolso",
    ],
    faqs: [
      {
        q: "O que é o Pack Trimestral IPTV?",
        a: "É o plano PortugalIPTV de 3 meses com 1 ligação: canais em direto, desporto e VOD no mesmo serviço dos outros packs, com pagamento único do trimestre.",
      },
      {
        q: "O que acontece no fim dos 3 meses?",
        a: "O acesso termina no fim do período pago. Pode renovar ou escolher outro plano (por exemplo o Pack Básico anual) quando quiser — não há cobrança automática escondida.",
      },
      {
        q: "Posso passar depois para um plano anual?",
        a: "Sim. No fim do trimestre, ou quando preferir, escolha um plano anual em Preços ou no Pack Básico / Premium / Família e conclua um novo checkout com o SKU adequado.",
      },
      {
        q: "1 ligação chega para a minha casa?",
        a: "Se só reproduz num ecrã de cada vez, sim. Se a sala e o quarto passam jornais ou desporto ao mesmo tempo, precisa de 2 ou 3 ligações — veja o Pack Premium ou Família.",
      },
      {
        q: "O conteúdo é diferente do pack anual?",
        a: "Não. A diferença deste pack é duração e número de ligações (aqui: 3 meses · 1 ligação). As funções do serviço são as da lista de inclusões, comum aos planos pagos.",
      },
      {
        q: "Posso pedir teste antes do Pack Trimestral?",
        a: "Sim. Peça o teste de 24 horas ao suporte (WhatsApp). Detalhe no artigo Teste IPTV Portugal — não é IPTV grátis ilimitado.",
      },
    ],
    getPrice: () => onePlan("3m").price,
    getCompare: () => onePlan("3m").compare,
    monthlyApprox: () => {
      const p = onePlan("3m").price;
      return (p / 3).toFixed(2).replace(".", ",");
    },
  },
  basico: {
    slug: "basico",
    path: "/pack-basico",
    planId: "1y",
    connections: 1,
    name: "Pack Básico",
    shortName: "Básico",
    seoTitle: "Pack Básico IPTV — 1 ano · 1 ligação",
    seoDescription:
      "Pack Básico PortugalIPTV: 1 ano, 1 ligação, melhor valor anual para um só ecrã. Pagamento único, ativação e suporte em português.",
    h1: "Pack Básico — 1 ano · 1 ligação",
    eyebrow: "Anual · 1 ecrã · melhor €/mês individual",
    durationLabel: "1 ano",
    pricePeriodLabel: "/ ano",
    intro:
      "O Pack Básico é o plano anual de entrada para quem vê num único ecrã de cada vez. Paga o ano à cabeça e beneficia do melhor custo mensal equivalente entre as opções de 1 ligação — sem criar “qualidades” fictícias: o catálogo e as funções são as do serviço PortugalIPTV.",
    forWhom:
      "Ideal para uma pessoa ou um agregado que só usa a Smart TV da sala (ou Fire Stick) em simultâneo. Se precisa de dois streams ao mesmo tempo, o Pack Premium (2 ligações) encaixa melhor.",
    valuePoints: [
      "Duração: 12 meses",
      "Ligações: 1 stream em simultâneo",
      "Melhor valor anual para uso individual (1 ecrã)",
      "Mesmo conjunto de funções do serviço (lista abaixo)",
      "Pagamento único — renove quando quiser em /renovar",
      "Teste 24h sob pedido · garantia 7 dias",
    ],
    faqs: [
      {
        q: "1 ligação chega se eu também uso o telemóvel?",
        a: "Pode instalar no telemóvel, mas um segundo ecrã a reproduzir ao mesmo tempo conta como segunda ligação. Com o Pack Básico, só um stream em direto ou VOD de cada vez.",
      },
      {
        q: "É melhor que o Pack Trimestral?",
        a: "Se já sabe que vai usar o serviço o ano inteiro num só ecrã, o Pack Básico costuma compensar no custo por mês. Se ainda está a testar hábitos e rede, o Trimestral reduz o compromisso.",
      },
      {
        q: "Como renovo no fim do ano?",
        a: "Use a página Renovar ou compre novamente o plano adequado. Não há renovação automática surpresa no fim do período pago.",
      },
      {
        q: "O Pack Básico tem menos canais que o Premium?",
        a: "Não. Nos nossos planos, a diferenciação real é duração × ligações × preço — não um catálogo “premium” separado inventado.",
      },
    ],
    getPrice: () => onePlan("1y").price,
    getCompare: () => onePlan("1y").compare,
    monthlyApprox: () => {
      const p = onePlan("1y").price;
      return (p / 12).toFixed(2).replace(".", ",");
    },
  },
  premium: {
    slug: "premium",
    path: "/pack-premium",
    planId: "1y2",
    connections: 2,
    name: "Pack Premium",
    shortName: "Premium",
    seoTitle: "Pack Premium IPTV — 1 ano · 2 ligações",
    seoDescription:
      "Pack Premium IPTV Portugal: 1 ano com 2 ligações em simultâneo. Sala + quarto ou TV + tablet, pagamento único, teste 24h e suporte em português.",
    h1: "Pack Premium IPTV — 1 ano · 2 ligações",
    eyebrow: "Pack Premium IPTV · 2 ecrãs em simultâneo",
    durationLabel: "1 ano",
    pricePeriodLabel: "/ ano",
    intro:
      "O Pack Premium IPTV da PortugalIPTV cobre casas com dois hábitos de visionamento ao mesmo tempo — sala e quarto, ou TV e tablet. São duas ligações simultâneas durante um ano, com o mesmo catálogo dos outros planos. A qualidade até 4K depende do conteúdo e da sua rede; não vendemos um “tier só 4K” separado.",
    forWhom:
      "Para casal ou dois ecrãs habituais que não querem que um stream “desligue” o outro. Se precisa de três streams (várias salas), veja o Pack Família. Se só usa um ecrã, o Pack Básico chega e custa menos.",
    depthSections: [
      {
        title: "Porquê o Pack Premium IPTV (e não só “mais caro”)",
        body: "A palavra Premium aqui significa duas ligações — não um catálogo secreto. Em Portugal, a frustração típica é o clássico na sala a cortar quando alguém abre o tablet. Este pack resolve esse pico de uso durante 12 meses, com pagamento único e suporte em português.",
      },
      {
        title: "Como encomendar o Pack Premium",
        body: "Confirme o preço nesta página, peça o teste de 24 horas se ainda não validou a casa, ou vá ao checkout. Depois da ativação, use os guias de instalação. Compare alternativas em Preços ou no Pack Família (3 ligações).",
      },
    ],
    valuePoints: [
      "Duração: 12 meses",
      "Ligações: 2 streams em simultâneo",
      "Encaixe típico: sala + quarto / TV + tablet",
      "Mesmas funções do serviço que os outros packs pagos",
      "Pagamento único do ano",
      "Teste 24h sob pedido · garantia 7 dias",
    ],
    faqs: [
      {
        q: "O que é o Pack Premium IPTV?",
        a: "É o plano anual PortugalIPTV com 2 ligações em simultâneo: ideal para dois ecrãs ativos ao mesmo tempo, com o mesmo serviço (canais, desporto, VOD) dos outros packs.",
      },
      {
        q: "O que conta como uma ligação?",
        a: "Cada reprodução ativa (canal em direto ou VOD) num dispositivo conta para o limite. Dois ecrãs a ver ao mesmo tempo = duas ligações.",
      },
      {
        q: "Serve para duas casas diferentes?",
        a: "O limite é de streams em simultâneo, não de “moradas” no marketing. Em termos práticos, se dois locais reproduzem ao mesmo tempo, ambos consomem ligações. Para três streams, use o Pack Família.",
      },
      {
        q: "O Premium tem 4K exclusivo?",
        a: "Não. Os planos incluem qualidade até 4K quando o conteúdo e a sua internet o permitem. A diferença deste pack é ter 2 ligações — não um catálogo 4K privado.",
      },
      {
        q: "Posso começar no Básico e mudar depois?",
        a: "Pode escolher outro plano no checkout quando precisar de mais ligações. Compare também a grelha completa em Preços (mensal, 6 meses, etc.).",
      },
      {
        q: "Posso testar antes de comprar o Pack Premium?",
        a: "Sim — teste de 24 horas sob pedido ao suporte. Guia completo no artigo Teste IPTV Portugal.",
      },
    ],
    getPrice: () => twoPlan("1y2").price,
    getCompare: () => twoPlan("1y2").compare,
    monthlyApprox: () => {
      const p = twoPlan("1y2").price;
      return (p / 12).toFixed(2).replace(".", ",");
    },
  },
  familia: {
    slug: "familia",
    path: "/pack-familia",
    planId: "3conn",
    connections: 3,
    name: "Pack Família",
    shortName: "Família",
    seoTitle: "Pack Família IPTV — 1 ano · 3 ligações",
    seoDescription:
      "Pack Família PortugalIPTV: 1 ano com 3 ligações em simultâneo para várias salas. Pagamento único, ativação e suporte em português.",
    h1: "Pack Família — 1 ano · 3 ligações",
    eyebrow: "Anual · casa com vários ecrãs",
    durationLabel: "1 ano",
    pricePeriodLabel: "/ ano",
    intro:
      "O Pack Família é o plano anual com três ligações em simultâneo — pensado para agregados com várias TVs ou dispositivos ativos ao mesmo tempo. Não prometemos “quatro dispositivos” nem extras inventados: são três streams, com o mesmo serviço e inclusões verificadas dos outros planos.",
    forWhom:
      "Para famílias ou partilhas em que três ecrãs podem estar a ver em simultâneo (salas diferentes, teens com tablet, etc.). Se só precisa de dois, o Pack Premium é suficiente; se só um, o Pack Básico.",
    valuePoints: [
      "Duração: 12 meses",
      "Ligações: 3 streams em simultâneo",
      "Encaixe típico: várias salas / agregados maiores",
      "Mesmas funções do serviço (lista abaixo)",
      "Pagamento único do ano",
      "Teste 24h sob pedido · garantia 7 dias",
    ],
    faqs: [
      {
        q: "São 3 ou 4 dispositivos?",
        a: "Neste serviço o Pack Família corresponde a 3 ligações em simultâneo — o valor e o SKU do checkout (3conn). Não anunciamos um quarto stream que o plano não inclui.",
      },
      {
        q: "Crianças com tablet contam?",
        a: "Sim, se estiverem a reproduzir conteúdo ao mesmo tempo que outros ecrãs. Cada stream ativo consome uma ligação, independentemente da idade do utilizador.",
      },
      {
        q: "Posso usar em localizações diferentes?",
        a: "O limite prático é o número de reproduções em simultâneo. Três streams ativos — mesmo em sítios distintos — esgotam o plano Família.",
      },
      {
        q: "Onde comparo com os outros packs?",
        a: "Nesta página nos packs irmãos, ou na grelha completa de Preços se quiser durações mensais ou de 6 meses.",
      },
    ],
    getPrice: () => getFamilyPlanPrice(),
    getCompare: () => getFamilyPlanCompare(),
    monthlyApprox: () => {
      const p = getFamilyPlanPrice();
      return (p / 12).toFixed(2).replace(".", ",");
    },
  },
};

export const packList: PackDefinition[] = [
  packs.trimestral,
  packs.basico,
  packs.premium,
  packs.familia,
];

export function getPack(slug: PackSlug): PackDefinition {
  return packs[slug];
}

export function checkoutHrefForPack(pack: PackDefinition): string {
  return `/checkout?plan=${encodeURIComponent(pack.planId)}&connections=${pack.connections}`;
}

export function siblingPacks(slug: PackSlug): PackDefinition[] {
  return packList.filter((p) => p.slug !== slug);
}

/** Plan ids that have dedicated pack product pages (avoid duplicate Product on /precos). */
export const PACK_OWNED_PLAN_IDS = new Set(["3m", "1y", "1y2", "3conn"]);
