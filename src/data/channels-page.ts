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
  count: string;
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
    count: "180+",
    description: "RTP, SIC, TVI e os canais que as famílias em Portugal veem todos os dias.",
    icon: Flag,
  },
  {
    title: "Desporto PT",
    count: "2,000+",
    description: "Liga Portugal, Sport TV, Champions e os eventos que os fãs portugueses seguem.",
    icon: Trophy,
  },
  {
    title: "Filmes & Séries",
    count: "140K+",
    description: "Cinema e séries em HD e 4K — entretenimento premium num só serviço IPTV PT.",
    icon: Clapperboard,
  },
  {
    title: "Entretenimento",
    count: "2,400+",
    description: "Reality, drama e canais de lazer pensados para o dia a dia em Portugal.",
    icon: Sparkles,
  },
  {
    title: "Notícias",
    count: "850+",
    description: "CMTV, CNN Portugal e informação nacional e internacional.",
    icon: Newspaper,
  },
  {
    title: "Infantil",
    count: "600+",
    description: "Conteúdo seguro para crianças e famílias portuguesas.",
    icon: Baby,
  },
  {
    title: "Documentários",
    count: "450+",
    description: "Natureza, história e descoberta para quem gosta de aprender.",
    icon: Film,
  },
  {
    title: "Música",
    count: "320+",
    description: "Concertos, vídeos e canais musicais para todas as idades.",
    icon: Headphones,
  },
  {
    title: "Lifestyle",
    count: "700+",
    description: "Culinária, casa e bem-estar no ritmo da vida em Portugal.",
    icon: Heart,
  },
  {
    title: "Canais Internacionais",
    count: "Extra",
    description: "Pacotes da Europa e América como benefício extra para lares multilingues em Portugal.",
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
      "Sport TV IPTV Portugal para jogos, estúdios e a cobertura que as casas portuguesas pedem mais nas noites de campeonato e europeias.",
  },
  {
    title: "Benfica TV",
    description:
      "Benfica TV no catálogo para quem segue os encarnados: treinos, jogos e conteúdos do clube sem mudar de serviço.",
  },
  {
    title: "Champions League",
    description:
      "Noites UEFA Champions League com o mesmo login Xtream — fixe os canais de desporto nos favoritos antes do apito inicial.",
  },
  {
    title: "Premier League & mais",
    description:
      "Futebol inglês e outras ligas para quem vai além da Liga Portugal — útil em casas com gostos mistos.",
  },
  {
    title: "Fórmula 1, UFC e eventos",
    description:
      "Motores, combate e eventos pontuais em HD/4K consoante a ligação. Em picos, prefira FHD estável a forçar Ultra HD.",
  },
];

/** Long-form sport authority for /channels — legal informational, not "listas m3u". */
/** Bump when refreshing seasonal Sport TV / Liga / rights notes (Phase 6). */
export const sportContentReviewed = "2026-07-20";

export const sportAuthorityBlocks: SportAuthorityBlock[] = [
  {
    id: "sport-tv",
    title: "Sport TV IPTV Portugal — ver no seu ecrã",
    paragraphs: [
      "Quem pesquisa “iptv sport tv portugal”, “sport tv iptv portugal” ou “iptv sportv portugal” quer, na prática, ver Sport TV em casa sem decoder tradicional. Na PortugalIPTV isso faz-se com um plano ativo, player (ex. IPTV Smarters) e login Xtream — não com listas M3U grátis partilhadas em fóruns.",
      "Depois da ativação, abra a categoria de desporto, fixe Sport TV nos favoritos e teste a rede às horas de pico. Em noites de Liga ou Champions, Wi‑Fi 5 GHz ou cabo na sala faz mais diferença do que mil canais a mais no anúncio.",
      "Não publicamos “listas IPTV Portugal actualizadas Sport TV” para download. Esse tipo de página atrai spam e desalinha-se de um serviço pago com suporte. Se precisa de Sport TV de forma estável, use o catálogo do serviço e os guias de instalação.",
    ],
  },
  {
    id: "liga",
    title: "Liga Portugal e desporto no dia-a-dia",
    paragraphs: [
      "IPTV desporto Portugal, para a maioria das famílias, significa Liga Portugal + canais de análise + eventos europeus. Organize favoritos por jornada: Sport TV, canais gerais PT para o pós-jogo, e o segundo ecrã só se o plano tiver ligações suficientes.",
      "Buffering no intervalo quase sempre é rede ou duas streams numa só ligação — não “falta de lista”. Veja o checklist de buffering no blog e confirme o número de conexões em Subscrições.",
    ],
  },
  {
    id: "benfica-tv",
    title: "Benfica TV e conteúdos de clube",
    paragraphs: [
      "Pesquisas como “lista iptv portugal benfica tv” costumam apontar para ficheiros partilhados. Aqui o caminho é outro: Benfica TV entra no catálogo do plano quando disponível, com o mesmo login dos restantes canais PT.",
      "Combine Benfica TV com Sport TV e RTP/SIC/TVI para cobrir jogo, conversa e notícias sem saltar entre apps. Detalhe editorial no artigo Liga Portugal e Benfica TV no blog.",
    ],
  },
  {
    id: "eleven",
    title: "Eleven Sports e outras marcas de desporto",
    paragraphs: [
      "“IPTV Eleven Sports Portugal” aparece em pesquisas sazonais. A disponibilidade de marcas e direitos muda com o calendário — o que importa é o catálogo ativo na sua conta no momento do jogo. Confirme no player após a ativação ou pergunte ao suporte WhatsApp antes de uma final importante.",
      "O princípio é o mesmo para DAZN e outros pacotes: serviço + player + rede, não uma “lista” anónima.",
    ],
  },
];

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
    a: "Duas streams em simultâneo pedem um plano de 2 ligações. Com 1 ligação, só um ecrã de cada vez. Compare em /subscriptions.",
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

export const libraryFeatures: LibraryFeature[] = [
  {
    title: "Conteúdo Português",
    description: "Canais IPTV Portugal em destaque — RTP, SIC, TVI, Sport TV e mais.",
    icon: Flag,
  },
  {
    title: "Atualizado todos os dias",
    description: "Catálogo renovado para o melhor IPTV Portugal se manter sempre fresco.",
    icon: Sparkles,
  },
  {
    title: "HD / FHD / 4K",
    description: "Streaming em qualidade elevada para Smart TV e boxes em Portugal.",
    icon: Clapperboard,
  },
  {
    title: "Streams estáveis",
    description: "Feito para noites de Liga Portugal e binge sem interrupções.",
    icon: Zap,
  },
  {
    title: "Desporto que importa",
    description: "IPTV Liga Portugal, Champions e eventos que os portugueses acompanham.",
    icon: Trophy,
  },
  {
    title: "Entretenimento familiar",
    description: "Filmes, séries e kids — entretenimento para famílias em Portugal.",
    icon: Tv,
  },
];

export const heroStats: ChannelStat[] = [
  { value: "15,000+", label: "Canais em direto" },
  { value: "IPTV PT", label: "Foco Portugal" },
  { value: "4K", label: "Streaming" },
  { value: "99,9%", label: "Uptime" },
];

export const libraryStats: ChannelStat[] = [
  { value: "15,000+", label: "Canais em direto" },
  { value: "140K+", label: "Filmes & Séries" },
  { value: "4K", label: "Streaming Ultra HD" },
  { value: "Instantâneo", label: "Ativação" },
  { value: "24/7", label: "Suporte" },
  { value: "PT", label: "Feito para Portugal" },
];

export const platformDescriptions: Record<string, string> = {
  "Prime Video": "Filmes e exclusivos premium no seu IPTV Português.",
  "Disney Plus": "Família, Marvel e Pixar — entretenimento para casas em Portugal.",
  "HBO Max": "Séries de prestígio e cinema num só serviço IPTV PT.",
  "Apple TV+": "Produções premiadas para ver em Smart TV em Portugal.",
  "SkyShowtime": "Entretenimento europeu popular junto de famílias portuguesas.",
  DAZN: "Desporto em direto para fãs que vivem em Portugal.",
  "RTP Play": "Catch-up português e conteúdos RTP no ecossistema IPTV Portugal.",
};
