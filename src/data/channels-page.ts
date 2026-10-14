import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Clapperboard,
  Film,
  Flag,
  Globe2,
  Headphones,
  Heart,
  Newspaper,
  Sparkles,
  Trophy,
  Tv,
  Zap,
} from "lucide-react";

export type ChannelCategory = {
  title: string;
  /** Short label only — no unverified numeric counts. */
  label?: string;
  description: string;
  icon: LucideIcon;
};

export type LibraryFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ChannelStat = {
  value: string;
  label: string;
};

export type SportHighlight = {
  title: string;
  description: string;
};

export type SportAuthorityBlock = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type ChannelFaq = {
  q: string;
  a: string;
};

/** Categories that matter to viewers in Portugal — not a world map. */
export const channelCategories: ChannelCategory[] = [
  {
    title: "Televisão Portuguesa",
    label: "PT",
    description: "RTP, SIC, TVI e os canais que as famílias em Portugal veem todos os dias.",
    icon: Flag,
  },
  {
    title: "Desporto PT",
    label: "Desporto",
    description: "Liga Portugal, Sport TV e as noites europeias — confirme o catálogo ativo no player.",
    icon: Trophy,
  },
  {
    title: "Filmes & Séries",
    label: "140K+",
    description: "Cinema e séries sob pedido (VOD) no mesmo serviço dos canais em direto.",
    icon: Clapperboard,
  },
  {
    title: "Entretenimento",
    label: "Lazer",
    description: "Reality, drama e canais de lazer para o dia a dia em Portugal.",
    icon: Sparkles,
  },
  {
    title: "Notícias",
    label: "Info",
    description: "CM TV, CNN Portugal e informação nacional e internacional.",
    icon: Newspaper,
  },
  {
    title: "Infantil",
    label: "Família",
    description: "Conteúdo para crianças e famílias — confirme as categorias no player.",
    icon: Baby,
  },
  {
    title: "Documentários",
    label: "Docs",
    description: "Natureza, história e descoberta para quem gosta de aprender.",
    icon: Film,
  },
  {
    title: "Música",
    label: "Música",
    description: "Concertos, vídeos e canais musicais para todas as idades.",
    icon: Headphones,
  },
  {
    title: "Estilo de vida",
    label: "Estilo de vida",
    description: "Culinária, casa e bem-estar no ritmo da vida em Portugal.",
    icon: Heart,
  },
  {
    title: "Canais Internacionais",
    label: "Extra",
    description: "Opções fora de Portugal como complemento para lares multilingues.",
    icon: Globe2,
  },
];

export const portugueseSports: SportHighlight[] = [
  {
    title: "Liga Portugal",
    description:
      "Acompanhe a Liga Portugal em direto no ecrã grande — jornadas, clássicos e a luta pelo título, com qualidade estável quando a rede aguenta HD/FHD.",
  },
  {
    title: "Sport TV",
    description:
      "Sport TV no catálogo para jogos, estúdios e a cobertura que as casas portuguesas pedem nas noites de campeonato e europeias.",
  },
  {
    title: "Benfica TV",
    description:
      "Benfica TV no catálogo, quando disponível, para treinos, jogos e conteúdos do clube sem mudar de serviço.",
  },
  {
    title: "Champions League",
    description:
      "Noites europeias com o mesmo login Xtream — fixe os canais de desporto nos favoritos antes do apito inicial.",
  },
  {
    title: "Premier League e mais",
    description:
      "Futebol inglês e outras ligas para quem vai além da Liga Portugal — útil em casas com gostos mistos.",
  },
  {
    title: "Fórmula 1, UFC e eventos",
    description:
      "Motores, combate e eventos pontuais em HD/4K consoante a ligação. Em picos, prefira FHD estável a forçar Ultra HD.",
  },
];

/** Bump when refreshing seasonal Sport TV / Liga / rights notes. */
export const sportContentReviewed = "2026-07-20";

export const sportAuthorityBlocks: SportAuthorityBlock[] = [
  {
    id: "sport-tv",
    title: "Sport TV no seu ecrã",
    paragraphs: [
      "Para ver Sport TV em casa sem decoder tradicional, use um plano PortugalIPTV ativo, um player compatível (por exemplo IPTV Smarters) e login Xtream — não listas M3U grátis partilhadas em fóruns.",
      "Depois da ativação, abra a categoria de desporto, fixe Sport TV nos favoritos e teste a rede às horas de pico. Em noites de Liga ou Champions, Wi‑Fi 5 GHz ou cabo na sala faz mais diferença do que mil canais a mais no anúncio.",
      "Não publicamos listas M3U de Sport TV para download. Se precisa de Sport TV de forma estável, use o catálogo do serviço e os guias de instalação.",
    ],
  },
  {
    id: "liga",
    title: "Liga Portugal e desporto no dia-a-dia",
    paragraphs: [
      "Para a maioria das famílias, desporto em IPTV significa Liga Portugal, canais de análise e eventos europeus. Organize favoritos por jornada: Sport TV, canais gerais PT para o pós-jogo, e o segundo ecrã só se o plano tiver ligações suficientes.",
      "Buffering no intervalo quase sempre é rede ou duas streams numa só ligação — não “falta de lista”. Veja o checklist de buffering no blog e confirme o número de conexões em Preços.",
    ],
  },
  {
    id: "benfica-tv",
    title: "Benfica TV e conteúdos de clube",
    paragraphs: [
      "Benfica TV entra no catálogo do plano quando disponível, com o mesmo login dos restantes canais PT — não através de ficheiros partilhados.",
      "Combine Benfica TV com Sport TV e RTP/SIC/TVI para cobrir jogo, conversa e notícias sem saltar entre apps. Detalhe editorial no artigo Liga Portugal e Benfica TV no blog.",
    ],
  },
  {
    id: "outras-marcas",
    title: "Outras marcas de desporto",
    paragraphs: [
      "A disponibilidade de marcas e direitos (por exemplo pacotes sazonais) muda com o calendário. O que importa é o catálogo ativo na sua conta no momento do jogo — confirme no player após a ativação ou pergunte ao suporte antes de uma final importante.",
      "O princípio é o mesmo para pacotes de desporto adicionais: serviço + player + rede, não uma lista anónima.",
    ],
  },
];

/**
 * Shared with `/perguntas-frequentes` via `channelFaqs.slice(0, 2)`.
 * Keep this array stable — do not replace with /canais-only catalogue FAQs.
 */
export const channelFaqs: ChannelFaq[] = [
  {
    q: "A PortugalIPTV tem Sport TV?",
    a: "Sim — Sport TV faz parte do cluster de desporto do catálogo quando ativo no seu plano. Após o login Xtream, procure na categoria Desporto e fixe nos favoritos.",
  },
  {
    q: "Onde vejo Liga Portugal e Benfica TV?",
    a: "Liga Portugal surge tipicamente via canais de desporto (incl. Sport TV). Benfica TV aparece no catálogo PT quando disponível. Confirme na app após ativar; o suporte valida se um canal específico não carregar.",
  },
  {
    q: "Porque não disponibilizam listas M3U grátis de Sport TV?",
    a: "Porque operamos um serviço pago com suporte e credenciais privadas. Páginas de “lista m3u grátis” são instáveis, arriscadas e fora do nosso modelo. Use o plano oficial e os guias de instalação.",
  },
  {
    q: "Quantas ligações preciso para ver o jogo na sala e no telemóvel?",
    a: "Duas streams em simultâneo pedem um plano de 2 ligações. Com 1 ligação, só um ecrã de cada vez. Compare em /precos.",
  },
  {
    q: "O desporto vem em 4K?",
    a: "Quando o stream e a sua rede o permitem. Em Wi‑Fi fraco, escolha FHD estável — especialmente em clássicos e Champions.",
  },
  {
    q: "Como instalar para ver canais IPTV Portugal?",
    a: "Ative o plano, receba Xtream por email e siga o guia do seu dispositivo (Smart TV, Fire Stick, Android, iOS ou MAG).",
  },
];

/** FAQ visible + schema on `/canais` only. */
export const canaisPageFaqs: ChannelFaq[] = [
  {
    q: "Que canais portugueses estão disponíveis?",
    a: "Exemplos em destaque nesta página incluem RTP1, RTP2, SIC, TVI, CM TV, CNN Portugal, Sport TV e Benfica TV — conforme o catálogo ativo do plano. Confirme sempre na app após o login.",
  },
  {
    q: "O serviço inclui canais de desporto?",
    a: "Sim. Há uma categoria de desporto no player, com foco em Liga Portugal, Sport TV e conteúdos de clube quando disponíveis. A cobertura exacta depende do catálogo ativo.",
  },
  {
    q: "Posso encontrar Sport TV?",
    a: "Sport TV faz parte do catálogo de desporto quando ativo no seu plano. Após o login Xtream, procure na categoria Desporto e fixe nos favoritos.",
  },
  {
    q: "Como encontro os canais depois de iniciar sessão?",
    a: "No player, navegue pelas categorias (Portugal, Desporto, Notícias, VOD, etc.), use a pesquisa da app se existir e fixe favoritos. O suporte ajuda se um canal não carregar.",
  },
  {
    q: "O que é o EPG?",
    a: "EPG é o guia electrónico de programação: a grelha de horários e programas no player. Ajuda a ver o que está a passar e o que vem a seguir — quando o canal e o catálogo o incluem.",
  },
  {
    q: "O catálogo inclui filmes e séries?",
    a: "Sim. Além dos canais em direto, há VOD sob pedido — mais de 200.000 filmes e mais de 40.000 séries no serviço (e a página usa também a moldura 140K+ VOD onde faz sentido). A disponibilidade de cada título pode mudar.",
  },
  {
    q: "Posso usar o serviço numa Smart TV?",
    a: "Sim. Smart TV, Fire Stick, Android, iOS, MAG e PC com player compatível. Veja aplicações e os guias de instalação.",
  },
  {
    q: "Posso usar mais de uma ligação?",
    a: "Os planos oferecem 1, 2 ou 3 ligações — o número de ecrãs em simultâneo. Duas streams pedem plano de 2 ligações. Compare em Preços.",
  },
  {
    q: "O serviço funciona com M3U grátis?",
    a: "Não operamos listas M3U anónimas grátis. A PortugalIPTV é um serviço pago com credenciais privadas e suporte. Listas partilhadas são instáveis e fora do nosso modelo.",
  },
  {
    q: "Existe teste gratuito?",
    a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Após a compra, a garantia de 7 dias aplica-se conforme a Política de Reembolso.",
  },
  {
    q: "Como começo?",
    a: "Escolha o plano em Preços, conclua o pagamento, receba as credenciais e configure um player. Os guias de instalação e o hub de aplicações ajudam passo a passo.",
  },
  {
    q: "O catálogo pode mudar?",
    a: "Sim. Canais e títulos VOD podem ser actualizados. Confirme o que precisa no player com a conta ativa; o suporte esclarece disponibilidade pontual.",
  },
];

export const libraryFeatures: LibraryFeature[] = [
  {
    title: "Conteúdo Português",
    description: "Canais IPTV Portugal em destaque — RTP, SIC, TVI, Sport TV e mais.",
    icon: Flag,
  },
  {
    title: "Catálogo actualizado",
    description: "O catálogo do serviço é mantido para uso diário — confirme sempre o que está ativo na sua conta.",
    icon: Sparkles,
  },
  {
    title: "HD / FHD / 4K",
    description: "Qualidade elevada quando o canal, o plano e a sua rede o permitem.",
    icon: Clapperboard,
  },
  {
    title: "Pensado para noites de jogo",
    description: "Desporto e canais PT no mesmo login — fixe favoritos e valide a rede antes do apito.",
    icon: Zap,
  },
  {
    title: "Desporto que importa",
    description: "Liga Portugal, Sport TV e eventos que as casas portuguesas acompanham, quando no catálogo ativo.",
    icon: Trophy,
  },
  {
    title: "Entretenimento familiar",
    description: "Filmes, séries e categorias infantis — entretenimento para famílias em Portugal.",
    icon: Tv,
  },
];

export const heroStats: ChannelStat[] = [
  { value: "15,000+", label: "Canais em direto" },
  { value: "IPTV PT", label: "Foco Portugal" },
  { value: "4K", label: "Quando a rede permite" },
  { value: "99,9%", label: "Disponibilidade (compromisso)" },
];

export const libraryStats: ChannelStat[] = [
  { value: "15,000+", label: "Canais em direto" },
  { value: "140K+", label: "Filmes & Séries (VOD)" },
  { value: "4K", label: "Quando a rede permite" },
  { value: "24h", label: "Teste sob pedido" },
  { value: "24/7", label: "Suporte" },
  { value: "7 dias", label: "Garantia" },
];

/** Atmosphere labels for brand logos — not claims of official third-party subscriptions. */
export const platformDescriptions: Record<string, string> = {
  "Prime Video": "Estilo de catálogo VOD — filmes e séries sob pedido no serviço.",
  "Disney Plus": "Referência visual de entretenimento familiar no ecossistema IPTV PT.",
  "HBO Max": "Referência visual de séries e cinema sob pedido.",
  "Apple TV+": "Referência visual de produções premium no ecrã.",
  "SkyShowtime": "Referência visual de entretenimento europeu popular.",
  DAZN: "Referência visual de desporto — confirme marcas no catálogo ativo.",
  "RTP Play": "Referência ao universo RTP — catch-up e conteúdos conforme o catálogo.",
};
