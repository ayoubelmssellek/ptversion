import { getPlans } from "@/lib/plan-pricing";

export const site = {
  name: "PortugalIPTV",
  tagline: "Streaming estável para Portugal — canais, desporto e VOD",
  email: "support@portugaliptvpro.shop",
};

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/subscriptions", label: "Subscrições" },
  { href: "/channels", label: "Canais" },
  { href: "/renew", label: "Renovar" },
  { href: "/why-us", label: "Sobre nós" },
  { href: "/installation-guides", label: "Instalação" },
  { href: "/blog", label: "Blog" },
];

export const featureBullets = [
  "Qualidade até 4K quando a rede o permite",
  "Streaming pensado para estabilidade em Portugal",
  "EPG e guia TV incluídos",
  "Canais portugueses e internacionais",
  "Biblioteca ampla de filmes e séries (VOD)",
  "Desporto em direto, incluindo Sport TV",
  "Atualizações regulares de catálogo",
  "Pedidos de canais e VOD quando disponíveis",
  "PPV em direto em HD / 4K",
  "Compatível com Smart TV, app Android e boxes",
  "Catch-up — recupere programas recentes",
  "Garantia de 7 dias",
  "Suporte 24/7 por email e WhatsApp",
];

export const checklistFeatures = [
  "Canais em direto",
  "VOD (filmes e séries)",
  "Qualidade até 4K",
  "Smart TV e apps",
  "Suporte 24/7",
  "Foco em uptime",
  "Tecnologia anti-freeze",
  "Streams protegidos",
];

export const whyCards = [
  {
    title: "Instalação fácil",
    body: "Comece em minutos na Smart TV, Android ou box — ativação simples, com guias passo a passo.",
  },
  {
    title: "Menos bloqueios do ISP",
    body: "VPN integrada para ajudar a proteger a ligação e reduzir limitações do operador.",
  },
  {
    title: "Servidores estáveis",
    body: "Infraestrutura pensada para noites de jogo e uso diário em Portugal — menos buffering, mais continuidade.",
  },
  {
    title: "Conteúdo PT e internacional",
    body: "Canais em português, desporto e catálogo internacional num só plano.",
  },
  {
    title: "App, Smart TV e box",
    body: "Funciona com os dispositivos que já tem em casa — Smart TV, Fire Stick, Android e mais.",
  },
  {
    title: "Suporte 24/7",
    body: "Ajuda com instalação, renovação e configuração — quando precisar, não só em horário de expediente.",
  },
];

export const planFeatures = [
  "Canais em direto (+45.000)",
  "Filmes e séries (VOD) (+200.000 filmes · +40.000 séries)",
  "Todos os eventos PPV e desporto premium",
  "Qualidade 4K / FHD / HD",
  "Guia TV (EPG) e Catch-up",
  "Smart TV, app e box",
  "Tecnologia anti-freeze",
  "Garantia de disponibilidade 99,9%",
  "Xtream Codes / M3U / MAG",
  "Ativação imediata",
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
    a: "Escolha o plano, conclua o checkout e siga as instruções na página de agradecimento. Em regra, a ativação é rápida após confirmação do pagamento — o suporte ajuda se precisar.",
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
/** Commercial FAQs for /subscriptions — compra / preço / ligações. */
export const subscriptionFaqs = [
  {
    q: "Quanto custa o IPTV Portugal neste site?",
    a: "O IPTV Portugal preço depende da duração (1 mês a 2 anos) e do número de ligações (1, 2 ou pack de 3). Os valores atualizados estão na grelha de planos desta página — pagamento único, sem renovação automática surpresa.",
  },
  {
    q: "Como comprar IPTV Portugal com a PortugalIPTV?",
    a: "Escolha o plano, avance para o checkout, pague e receba as credenciais por email. Depois instale um player (ex. IPTV Smarters) com Xtream Codes. O suporte WhatsApp ajuda se o login falhar.",
  },
  {
    q: "1, 2 ou 3 ligações — qual escolher?",
    a: "1 ligação: um ecrã de cada vez (sala OU telemóvel). 2 ligações: sala + quarto/tablet em simultâneo. 3 ligações: pack familiar para várias TVs. Cada ecrã a reproduzir conta como uma ligação.",
  },
  {
    q: "O que está incluído na assinatura IPTV Portugal?",
    a: "Canais em direto (incluindo PT e desporto conforme catálogo), VOD, EPG, qualidade até 4K consoante a rede, e suporte 24/7. Confirme o catálogo em Canais antes de decidir.",
  },
  {
    q: "Posso testar antes de assinar?",
    a: "Sim: peça o teste de 24 horas ao suporte. Depois da compra, a garantia de 7 dias aplica-se conforme a Política de Reembolso. Não prometemos “IPTV Portugal teste grátis” ilimitado.",
  },
  {
    q: "A PortugalIPTV encaixa no meu uso?",
    a: "Depende da sua rede, número de ecrãs e se precisa de Sport TV no dia-a-dia. Compare planos nesta página e leia Sobre nós. Para rankings/critérios de “melhor IPTV”, use o artigo do blog 2026 — não esta FAQ.",
  },
];

export const trustCommitments = [
  {
    title: "Ativação rápida",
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
    body: "Checkout com cartão e carteiras digitais. Os detalhes da conta são enviados por canais privados após o pedido.",
  },
];
