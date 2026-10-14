import { getPlans } from "@/lib/plan-pricing";

export const site = {
  name: "PortugalIPTV",
  tagline: "Streaming estável para Portugal — canais, desporto e VOD",
  email: "support@portugaliptvpro.shop",
};

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/canais", label: "Canais" },
  { href: "/precos", label: "Preços" },
  { href: "/aplicacoes", label: "Aplicações" },
  { href: "/revendedores", label: "Revendedores" },
  { href: "/perguntas-frequentes", label: "Perguntas frequentes" },
];

export const planFeatures = [
  "Canais em direto (+45.000)",
  "Filmes e séries (VOD) (+200.000 filmes · +40.000 séries)",
  "Todos os eventos PPV e desporto premium",
  "Qualidade 4K / FHD / HD",
  "Guia TV (EPG) e recuperação de programas",
  "Smart TV, app e box",
  "Tecnologia anti-congelamento",
  "Disponibilidade 99,9% (compromisso de serviço)",
  "Xtream Codes / M3U / MAG",
  "Ativação após confirmação do pagamento",
  "Suporte 24/7",
  "VPN integrada e proteção da privacidade",
  "Canais adultos (opcional)",
  "Garantia de 7 dias",
];

/** Prices & checkout URLs from Vercel env — see `lib/plan-pricing.ts` and `.env.example`. */
export const plans = getPlans();

export const faqs = [
  {
    q: "O que é a PortugalIPTV?",
    a: "É um serviço de IPTV em Portugal (Portugal IPTV) com canais PT, desporto e VOD. Compra um plano, recebe credenciais Xtream e instala num player no ecrã que já tem — com suporte em português.",
  },
  {
    q: "Quanto custam os planos?",
    a: "Os preços começam no plano mensal e descem nos planos mais longos. Veja a página de subscrições para comparar durações e número de ligações — pagamento único, sem renovação automática surpresa.",
  },
  {
    q: "Como compro e ativo o serviço?",
    a: "Escolha o plano, conclua o pagamento e siga as instruções na página de agradecimento. Em regra, a ativação é rápida após confirmação do pagamento — o suporte ajuda se precisar.",
  },
  {
    q: "Existe período de teste ou garantia?",
    a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivos e rede. Após a compra, aplica-se a garantia de satisfação de 7 dias nos termos da Política de Reembolso — não é IPTV grátis ilimitado.",
  },
  {
    q: "Como decidir se um IPTV Portugal serve a minha casa?",
    a: "Veja ecrãs em simultâneo, Sport TV, rede e suporte. Checklist curto no blog; para a pesquisa “melhor IPTV Portugal”, o artigo principal é Melhor IPTV Portugal 2026 — depois compare planos.",
  },
  {
    q: "O que diferencia a PortugalIPTV?",
    a: "Focamo-nos em estabilidade para utilizadores em Portugal, catálogo com canais PT e desporto, instalação guiada e suporte contínuo — não apenas numa lista longa de nomes de canais.",
  },
  {
    q: "O que está incluído?",
    a: "Canais em direto, desporto (incluindo Sport TV quando disponível no catálogo), filmes e séries on demand, e qualidade até 4K consoante a rede e o dispositivo.",
  },
  {
    q: "Funciona na Smart TV e em boxes Android?",
    a: "Sim. A maioria das Smart TVs, Fire Stick, boxes Android, telemóveis e PCs funciona com um player compatível (por exemplo IPTV Smarters). Veja os guias de instalação.",
  },
  {
    q: "Preciso de hardware especial?",
    a: "Não. Use a Smart TV, Fire Stick, box Android, telemóvel ou PC que já tem. Uma ligação estável (idealmente 15–20 Mbps ou mais) melhora a experiência em HD/4K.",
  },
  {
    q: "Como instalar depois de comprar?",
    a: "Instale um player compatível, introduza as credenciais enviadas após o pagamento e carregue o guia TV. Os nossos tutoriais cobrem Smart TV, Android, Fire Stick, iOS e MAG.",
  },
  {
    q: "Posso renovar o plano?",
    a: "Sim. Use a página Renovar ou adquira um novo plano na página de subscrições quando o atual terminar.",
  },
  {
    q: "IPTV é legal em Portugal?",
    a: "A tecnologia IPTV em si não responde sozinha à pergunta — importa a origem dos conteúdos e o modelo do serviço. Não publicamos listas M3U grátis. Leia o artigo sobre lista IPTV Portugal grátis (riscos e alternativas) e os Termos de Serviço.",
  },
  {
    q: "Como contacto o suporte?",
    a: `Por email (${site.email}) ou WhatsApp a partir do website. Ajudamos com compra, instalação e renovação.`,
  },
];

/**
 * Trust commitments — factual service promises, NOT fabricated customer reviews.
 * Do not present these as named third-party testimonials.
 */
export const trustCommitments = [
  {
    title: "Ativação após pagamento",
    body: "Após a confirmação do pagamento, enviamos os dados de acesso e acompanhamos a instalação se precisar.",
  },
  {
    title: "Garantia de 7 dias",
    body: "Teste de 24 horas sob pedido ao suporte. Após compra, garantia de 7 dias segundo a Política de Reembolso.",
  },
  {
    title: "Suporte em português",
    body: "Ajuda por email e WhatsApp para configuração em Smart TV, Android, Fire Stick e outros dispositivos.",
  },
  {
    title: "Pensado para Portugal",
    body: "Catálogo com foco em canais PT e desporto, para uso diário e noites de Liga Portugal.",
  },
  {
    title: "Vários ecrãs",
    body: "Planos de 1, 2 ou 3 ligações — escolha conforme a sua casa, sem pagar por ecrãs que não usa.",
  },
  {
    title: "Pagamento seguro",
    body: "Pagamento com cartão e carteiras digitais. Os detalhes da conta são enviados por canais privados após o pedido.",
  },
];
