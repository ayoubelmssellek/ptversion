export type Guide = {
  slug: string;
  title: string;
  short: string;
  seoTitle?: string;
  seoDescription?: string;
  intro: string;
  needs: string[];
  steps: { title: string; body: string }[];
  tips: string[];
  sections?: { heading: string; paragraphs: string[] }[];
  faqs?: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "android",
    title: "IPTV Android Portugal — telemóvel, tablet e TV",
    short:
      "Como instalar IPTV Android Portugal com Xtream Codes: telemóvel, tablet, Android TV e Google TV. Passo a passo em português.",
    seoTitle: "IPTV Android Portugal — Como instalar (telemóvel e TV)",
    seoDescription:
      "HowTo: instalar IPTV Android Portugal passo a passo (Play Store, Xtream Codes). Erros e troubleshooting estão no artigo do blog — não nesta página.",
    intro:
      "Este é o HowTo oficial de instalação IPTV Android Portugal (telemóvel, tablet, Android TV e Google TV): instalar o player, login Xtream e carregar canais. Se o app já falha com Invalid details, sem streams ou buffering, use o artigo de troubleshooting /blog/iptv-android-portugal-como-instalar em vez de repetir estes passos. Credenciais chegam por email após ativar um plano em PortugalIPTV.",
    needs: [
      "Dispositivo Android (telemóvel, tablet, Android TV ou Google TV)",
      "Internet estável (Wi‑Fi 5 GHz recomendado para HD/FHD)",
      "Conta Google / Play Store ativa",
      "Credenciais PortugalIPTV: URL do servidor, utilizador e palavra-passe",
      "Plano ativo (uma ligação por ecrã em simultâneo, conforme o pacote)",
    ],
    steps: [
      {
        title: "Ativar o serviço e guardar as credenciais",
        body: "Em portugaliptvpro.shop escolha o plano e conclua a compra. No email de confirmação encontra URL do servidor, utilizador e palavra-passe (Xtream Codes). Guarde-os — vai precisar deles no player Android.",
      },
      {
        title: "Instalar o player na Play Store",
        body: "Abra a Play Store e procure IPTV Smarters ou IPTV Smarters Pro. Em Android TV / Google TV use o teclado no ecrã. Evite APKs de sites desconhecidos: preferimos a loja oficial para atualizações e estabilidade.",
      },
      {
        title: "Abrir o app e escolher Xtream Codes API",
        body: "Ao abrir o Smarters, escolha Login with Xtream Codes API (não M3U, salvo indicação). Introduza exatamente: Name (qualquer nome, ex. Casa), Username, Password e URL do servidor do email — sem espaços extra.",
      },
      {
        title: "Carregar canais em direto e VOD",
        body: "Aguarde o download das categorias. Em Live TV encontra canais PT (RTP, SIC, TVI), Sport TV e internacionais. Em Movies / Series acede ao VOD. Fixe favoritos para acesso rápido no dia-a-dia.",
      },
      {
        title: "Otimizar rede e qualidade",
        body: "Ligue o telemóvel ou a box à rede 5 GHz se possível. Em eventos 4K, feche outras apps e evite VPN lenta. Se bufferar, baixe temporariamente a qualidade no player ou reinicie o router.",
      },
      {
        title: "Android TV / Google TV — atalho na TV",
        body: "Na Android TV, mova o Smarters para a linha de apps favoritas. Use o comando de voz ou o menu de apps para abrir mais depressa. Uma ligação contratada = um ecrã em simultâneo.",
      },
    ],
    tips: [
      "IPTV Portugal gratis Android em sites duvidosos costuma falhar em jogos — prefira plano ativo com suporte.",
      "Se o login falhar, copie URL/utilizador/password de novo do email (erros de digitação são a causa nº 1).",
      "Limpe cache do Smarters em Definições Android → Apps se as categorias não atualizarem.",
      "Tablet e telemóvel partilham a mesma lógica; na TV use Wi‑Fi forte ou cabo via adaptador.",
    ],
    sections: [
      {
        heading: "IPTV Portugal Android — telemóvel vs TV",
        paragraphs: [
          "No telemóvel Android, o Smarters funciona bem em Wi‑Fi e em dados móveis (consumo elevado em HD). No tablet, o ecrã maior ajuda a navegar categorias e EPG. Em Android TV / Google TV o mesmo login Xtream carrega canais e VOD no ecrã grande — ideal para Sport TV e filmes.",
          "A diferença prática é a rede: na sala, evite saturar o Wi‑Fi com downloads. Se tiver duas pessoas a ver ao mesmo tempo, precisa de um plano com duas ligações. Consulte os planos em /subscriptions e o catálogo em /channels.",
        ],
      },
      {
        heading: "Xtream Codes vs lista M3U no Android",
        paragraphs: [
          "Xtream Codes API é o método recomendado em PortugalIPTV: URL + utilizador + password. A lista M3U também funciona em alguns players, mas o Xtream costuma atualizar categorias e EPG com menos atrito. Se o suporte enviar M3U, escolha Add Playlist / M3U no player e cole o link HTTPS completo.",
          "Não partilhe as credenciais em grupos públicos. Cada ligação é para uso doméstico conforme o plano — partilha excessiva pode degradar a experiência ou violar os termos.",
        ],
      },
      {
        heading: "Problemas comuns em IPTV Android Portugal",
        paragraphs: [
          "Buffering: teste outro canal HD; se todos falharem, reinicie router e player. App fecha sozinho: atualize o Smarters na Play Store e libere espaço. Canais em falta: force refresh no player ou peça atualização ao suporte WhatsApp.",
          "Para um guia comercial mais longo sobre instalação Android, veja também o artigo no blog. Este guia é o HowTo oficial passo a passo.",
        ],
      },
    ],
    faqs: [
      {
        q: "Como instalar IPTV Android Portugal de forma estável?",
        a: "Instale IPTV Smarters na Play Store, use Xtream Codes com as credenciais do email e ligue Wi‑Fi 5 GHz. Evite APKs de fontes desconhecidas.",
      },
      {
        q: "IPTV Portugal gratis Android funciona bem?",
        a: "Listas “grátis” costumam falhar em desporto e mudam sem aviso. Um plano ativo com suporte em português é mais fiável para Liga Portugal e Sport TV.",
      },
      {
        q: "Posso usar o mesmo login no telemóvel e na TV?",
        a: "Sim, mas cada ecrã em simultâneo conta como uma ligação. Escolha 1, 2 ou 3 conexões conforme a casa.",
      },
    ],
  },
  {
    slug: "smart-tv",
    title: "IPTV Smart TV Portugal — Samsung, LG e Android TV",
    short:
      "Instalar IPTV Smart TV Portugal: Samsung, LG e Android TV com players da loja e login Xtream Codes.",
    seoTitle: "IPTV Smart TV Portugal — Samsung, LG e Android TV",
    seoDescription:
      "Guia IPTV Smart TV Portugal: instalar em Samsung, LG e Android TV, login Xtream e ver canais PT sem complicação.",
    intro:
      "IPTV Smart TV Portugal permite ver canais portugueses e desporto no ecrã grande sem decoder tradicional. Samsung, LG e Android TV usam players da respetiva loja; o login Xtream Codes é semelhante em todos. Depois de ativar o plano PortugalIPTV, siga a secção do seu modelo.",
    needs: [
      "Smart TV com loja de apps (Samsung, LG, Android TV ou Google TV)",
      "Wi‑Fi estável ou cabo Ethernet (recomendado para FHD/4K)",
      "Credenciais Xtream Codes do email PortugalIPTV",
      "Comando da TV e alguns minutos para instalar o player",
    ],
    steps: [
      {
        title: "Confirmar modelo e loja de apps",
        body: "Samsung: Smart Hub / Apps. LG: Content Store. Android TV / Google TV: Google Play. Anote o ano do modelo — players disponíveis variam ligeiramente.",
      },
      {
        title: "Instalar o player IPTV",
        body: "Procure IPTV Smarters, IBO Player ou Smart IPTV conforme o que a loja oferecer no seu país/modelo. Instale apenas da loja oficial da TV.",
      },
      {
        title: "Login Xtream Codes",
        body: "Abra o app → Xtream Codes API → introduza URL do servidor, utilizador e password do email. Em alguns players LG/Samsung pode ser necessário ativar o dispositivo com um código no site do player (siga o ecrã).",
      },
      {
        title: "Carregar Live TV e favoritos",
        body: "Aguarde categorias. Marque RTP, SIC, TVI, Sport TV e os canais que usa todos os dias. O EPG (guia) aparece quando o player e a lista o suportam.",
      },
      {
        title: "Rede e qualidade no ecrã grande",
        body: "Prefira cabo Ethernet ou Wi‑Fi 5 GHz. Desative poupança agressiva de energia na TV que suspende apps. Em finais, feche outras apps smart e downloads na rede.",
      },
    ],
    tips: [
      "Smart TV iptv portugal funciona melhor com cabo em apartamentos com Wi‑Fi congestionado.",
      "Se a app não estiver na loja PT, use Android TV box / Fire Stick como alternativa estável.",
      "Atualize o firmware da TV periodicamente para evitar crashes do player.",
    ],
    sections: [
      {
        heading: "Samsung — IPTV Portugal Smart TV",
        paragraphs: [
          "Nas Samsung recentes, abra Apps e instale um player compatível (Smarters ou equivalente disponível). Conclua o login Xtream. Se a app pedir ativação externa, use o telemóvel no mesmo Wi‑Fi para confirmar o código. Depois fixe a app no ecrã inicial Samsung.",
          "Modelos mais antigos podem ter loja limitada. Nesse caso, um Fire Stick ou Android box ligado à HDMI é a solução mais estável para IPTV Smart TV Portugal.",
        ],
      },
      {
        heading: "LG — Content Store e players",
        paragraphs: [
          "Na LG webOS, abra a Content Store e procure players IPTV suportados. Alguns usam código de ativação no site do desenvolvedor. Introduza as mesmas credenciais Xtream do email PortugalIPTV. Teste um canal HD e um canal Sport TV antes de contar com a noite de jogo.",
        ],
      },
      {
        heading: "Android TV / Google TV na sala",
        paragraphs: [
          "Se a Smart TV já corre Android TV, o fluxo é idêntico ao guia Android: Play Store → Smarters → Xtream. É muitas vezes a experiência mais simples. Veja também o guia Android e os planos em /subscriptions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Qual a melhor forma de IPTV Smart TV Portugal?",
        a: "Player da loja oficial + Xtream Codes + Wi‑Fi 5 GHz ou cabo. Samsung, LG e Android TV seguem o mesmo princípio de login.",
      },
      {
        q: "A minha Samsung não tem o player na loja. E agora?",
        a: "Use Fire Stick, Chromecast com Google TV ou Android box na HDMI — instalação rápida e estável.",
      },
      {
        q: "Posso ver Sport TV na Smart TV?",
        a: "Sim, com plano ativo e categorias de desporto carregadas. Confirme o catálogo em /channels.",
      },
    ],
  },
  {
    slug: "firestick",
    title: "Fire Stick — IPTV Smarters Pro e Android Box",
    short:
      "Instalar IPTV Smarters Pro no Fire Stick: Downloader, Xtream Codes e canais Portugal no ecrã grande.",
    seoTitle: "Fire Stick IPTV Portugal — instalação passo a passo",
    seoDescription:
      "HowTo: instalar IPTV no Fire Stick (Downloader/Appstore, abrir o player, Xtream). Login detalhado e erros → blog Smarters; comparar apps → blog de players.",
    intro:
      "Este guia é só instalação no Fire Stick / Android box: preparar o Stick, instalar o player e fazer o primeiro login Xtream. Para campos Xtream e erros (Invalid details, etc.) use /blog/iptv-smarters-pro-portugal. Para comparar Smarters vs TiviMate use /blog/top-apps-for-firestick-2026 — sem repetir o HowTo aqui.",
    needs: [
      "Fire Stick (ou Android box) ligado à TV e à internet",
      "Conta Amazon no Fire Stick",
      "Downloader (opcional, se instalar via APK)",
      "Credenciais Xtream Codes PortugalIPTV",
    ],
    steps: [
      {
        title: "Preparar o Fire Stick",
        body: "Atualize o software em Definições. Ligue Wi‑Fi 5 GHz ou cabo via adaptador. Reinicie o Stick antes de instalar para libertar memória.",
      },
      {
        title: "Permitir apps de fontes desconhecidas (se usar APK)",
        body: "Definições → O meu Fire TV → Opções de programador / Segurança → permitir instalação de apps de fontes desconhecidas para o Downloader, se a Amazon Appstore não tiver o player.",
      },
      {
        title: "Instalar IPTV Smarters Pro",
        body: "Procure IPTV Smarters na Amazon Appstore. Se não estiver disponível, instale o Downloader, abra-o e use o APK indicado pelo suporte PortugalIPTV (fonte fiável). Conclua a instalação e abra o Smarters Pro.",
      },
      {
        title: "Login Xtream Codes no Smarters",
        body: "Escolha Xtream Codes API. Campos: Name (ex. FireStick Sala), Username, Password, URL do servidor — exatamente como no email. Aguarde o carregamento das categorias Live e VOD.",
      },
      {
        title: "Favoritos e EPG",
        body: "Adicione Sport TV, RTP e canais do dia-a-dia aos favoritos. Ative o guia (EPG) nas definições do Smarters se disponível. Assim reduz o tempo a navegar durante o jogo.",
      },
      {
        title: "Performance no Fire Stick",
        body: "Em Definições do Stick, force a parar apps em segundo plano se notar lentidão. Limpe cache do Smarters periodicamente. Uma ligação = um Stick a reproduzir em simultâneo.",
      },
    ],
    tips: [
      "IPTV Smarters Portugal no Fire Stick é a combinação mais pedida — mantenha o app atualizado.",
      "Se buffering só em 4K, escolha stream FHD na noite de jogo.",
      "Não instale APKs de fóruns aleatórios; peça link ao suporte WhatsApp.",
    ],
    sections: [
      {
        heading: "IPTV Smarters Pro Portugal no Fire Stick",
        paragraphs: [
          "Na instalação do Fire Stick usamos tipicamente IPTV Smarters / Pro: interface simples e Xtream Codes. O “Pro” no nome da app não é o nosso domínio — é o player. Credenciais = plano PortugalIPTV.",
          "Comparar players (Smarters vs TiviMate): /blog/top-apps-for-firestick-2026. Login e erros do Smarters: /blog/iptv-smarters-pro-portugal. Este HowTo não duplica esses artigos.",
        ],
      },
      {
        heading: "Fire Stick vs Android box",
        paragraphs: [
          "Android boxes (com Play Store) muitas vezes permitem instalar Smarters direto da loja Google, sem Downloader. O login Xtream é idêntico. Escolha o dispositivo que já tem; o plano PortugalIPTV funciona em ambos.",
        ],
      },
    ],
    faqs: [
      {
        q: "Como pôr IPTV Smarters Pro no Fire Stick?",
        a: "Appstore ou Downloader + APK fiável, depois Xtream Codes com URL, user e password do email PortugalIPTV.",
      },
      {
        q: "IPTV Smarters Player Portugal é diferente?",
        a: "São variantes da mesma família de players. O importante é o login Xtream correto e a rede estável.",
      },
    ],
  },
  {
    slug: "ios",
    title: "IPTV iPhone, iPad e Apple TV Portugal",
    short:
      "Instalar IPTV no iPhone, iPad e Apple TV: App Store, Smarters e login Xtream Codes.",
    seoTitle: "IPTV iPhone Portugal e Apple TV — instalação",
    seoDescription:
      "Guia IPTV iPhone Portugal e Apple TV: instalar player na App Store, Xtream Codes e ver canais PT em iOS.",
    intro:
      "IPTV iPhone Portugal e Apple TV usam players da App Store com login Xtream Codes. O fluxo é limpo: instalar app, introduzir credenciais do email PortugalIPTV e carregar Live TV. Ideal para ver fora de casa (Wi‑Fi) ou na sala via Apple TV.",
    needs: [
      "iPhone, iPad ou Apple TV com App Store",
      "Apple ID ativo",
      "Wi‑Fi estável (dados móveis consomem muito em HD)",
      "Credenciais Xtream Codes PortugalIPTV",
    ],
    steps: [
      {
        title: "Instalar o player na App Store",
        body: "No iPhone/iPad procure IPTV Smarters ou player IPTV compatível com Xtream. Na Apple TV use a App Store do tvOS. Instale apenas apps oficiais.",
      },
      {
        title: "Permitir rede local / permissões",
        body: "Se o iOS pedir permissões de rede, aceite para o player carregar streams. Em VPN corporativa ou restrições escolares, o stream pode falhar — teste sem VPN.",
      },
      {
        title: "Login Xtream Codes",
        body: "Abra o app → Xtream Codes → URL, utilizador, password do email. Aguarde categorias. Em iPad, o ecrã maior facilita EPG e favoritos.",
      },
      {
        title: "Apple TV na sala",
        body: "Na Apple TV, o mesmo login funciona. Use o Siri Remote para favoritos. Prefira Wi‑Fi 5 GHz ou Ethernet no router/Apple TV quando possível.",
      },
      {
        title: "AirPlay e segunda tela",
        body: "Pode espelhar o iPhone para a TV via AirPlay, mas a reprodução nativa na Apple TV costuma ser mais estável. Cada ecrã em simultâneo conta para o limite de ligações.",
      },
    ],
    tips: [
      "Atualize iOS/tvOS antes de reportar erros de player.",
      "Em dados móveis, use qualidade HD e Wi‑Fi sempre que possível.",
      "Guarde um print das credenciais num sítio seguro (não em redes sociais).",
    ],
    sections: [
      {
        heading: "IPTV Portugal Apple TV",
        paragraphs: [
          "Apple TV é excelente para IPTV Portugal Apple TV quando o player tvOS está disponível na sua região. Se a App Store não listar o player, use Fire Stick / Android TV na mesma sala ou iPhone com AirPlay como recurso temporário.",
        ],
      },
      {
        heading: "iPhone e iPad no dia-a-dia",
        paragraphs: [
          "Para notícias RTP e um jogo ocasional, o iPhone chega. Para séries VOD, o iPad é mais confortável. Veja o artigo do blog sobre streaming em iPhone/iPad e os planos em /subscriptions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Existe IPTV iPhone Portugal estável?",
        a: "Sim, com player da App Store + Xtream Codes + Wi‑Fi bom. Evite listas M3U de origem desconhecida.",
      },
      {
        q: "Funciona na Apple TV 4K?",
        a: "Sim, se o player tvOS estiver instalado e a rede aguentar FHD/4K. Teste um canal HD primeiro.",
      },
    ],
  },
  {
    slug: "mag",
    title: "MAG e STB — portal e MAC IPTV Portugal",
    short:
      "Configurar MAG / STB com portal e endereço MAC para IPTV Portugal. Passos em português.",
    seoTitle: "MAG IPTV Portugal — portal e MAC",
    seoDescription:
      "Como configurar box MAG ou STB com portal IPTV Portugal: MAC, URL do portal e ativação.",
    intro:
      "Boxes MAG e muitos STB usam portal (URL) em vez da app Smarters. Precisa do endereço MAC do equipamento e da URL de portal fornecida após a ativação. Este guia resume o fluxo típico em português.",
    needs: [
      "Box MAG ou STB compatível com portal",
      "TV e comando do STB",
      "Internet por cabo (recomendado) ou Wi‑Fi estável",
      "MAC do dispositivo e URL de portal do suporte/email",
    ],
    steps: [
      {
        title: "Obter o MAC da box",
        body: "Em Definições / System / About anote o MAC (formato AA:BB:CC:…). Envie ao suporte se o portal for ativado manualmente do lado do servidor.",
      },
      {
        title: "Introduzir a URL do portal",
        body: "Em Settings → Servers / Portals, cole a URL de portal fornecida (https://…). Guarde e reinicie a box se pedido.",
      },
      {
        title: "Aguardar autorização",
        body: "Após o MAC estar autorizado no servidor, os canais aparecem no menu Live. Se ficar em loading, confirme MAC e URL com o suporte WhatsApp.",
      },
      {
        title: "Favoritos e qualidade",
        body: "Organize favoritos PT e desporto. Use cabo Ethernet sempre que possível — STBs sofrem mais com Wi‑Fi congestionado.",
      },
    ],
    tips: [
      "MAC errado = portal vazio. Confirme dígito a dígito.",
      "Não partilhe o portal em grupos públicos.",
      "Se migrar de Smarters para MAG, peça portal dedicado ao suporte.",
    ],
    sections: [
      {
        heading: "MAG vs app no telemóvel",
        paragraphs: [
          "MAG é ótimo na sala; no telemóvel continue com Android/iOS + Smarters e Xtream. O mesmo plano pode cobrir ambos conforme o número de ligações. Veja /subscriptions.",
        ],
      },
    ],
    faqs: [
      {
        q: "O que é o portal MAG?",
        a: "É a URL que a box usa para carregar a lista de canais. Diferente do login Xtream nas apps móveis.",
      },
      {
        q: "Não aparecem canais após meter o portal",
        a: "Verifique MAC autorizado, URL correta e reinício da box. Contacte o suporte com foto do MAC.",
      },
    ],
  },
  {
    slug: "windows",
    title: "Windows e macOS — IPTV no computador",
    short:
      "Ver IPTV Portugal no PC Windows ou Mac com player Xtream Codes ou VLC.",
    seoTitle: "IPTV Windows e Mac — instalar no PC",
    seoDescription:
      "Como ver IPTV Portugal no Windows ou macOS: players com Xtream Codes e dicas de rede.",
    intro:
      "No PC ou Mac pode usar um player com Xtream Codes (ou VLC com lista, se fornecida). Útil para escritório em casa ou como ecrã extra — conte sempre as ligações do plano.",
    needs: [
      "Windows 10/11 ou macOS recente",
      "Player IPTV com Xtream ou VLC",
      "Credenciais PortugalIPTV",
      "Ethernet ou Wi‑Fi estável",
    ],
    steps: [
      {
        title: "Instalar um player compatível",
        body: "Descarregue um player IPTV com suporte Xtream Codes para Windows/macOS a partir do site oficial do developer, ou use a app indicada pelo suporte.",
      },
      {
        title: "Login Xtream",
        body: "Introduza URL, utilizador e password. Carregue Live TV. Em portáteis, ligue à corrente em sessões longas para evitar throttling.",
      },
      {
        title: "Alternativa VLC",
        body: "Se receber link M3U, abra VLC → Media → Open Network Stream e cole o URL. O EPG pode ser limitado face ao Smarters.",
      },
    ],
    tips: [
      "Feche VPNs lentas e clientes P2P durante o jogo.",
      "Fullscreen + cabo = menos micro-cortes.",
      "O PC conta como uma ligação — igual a uma Smart TV.",
    ],
    sections: [
      {
        heading: "IPTV no PC em Portugal — quando faz sentido",
        paragraphs: [
          "Usar o computador como ecrã extra é útil em home office ou quando a Smart TV está ocupada. O login Xtream é o mesmo do telemóvel ou Fire Stick; o limite continua a ser o número de ligações do plano.",
          "Prefira Ethernet no PC de secretária. Em portáteis Wi‑Fi, sente-se perto do router em noites de desporto. Para 4K no monitor, leia /blog/iptv-4k-portugal — muitos monitores “4K” ainda dependem de bitrate e CPU/GPU decentes.",
        ],
      },
      {
        heading: "Players vs Kodi no Windows",
        paragraphs: [
          "Um player Xtream dedicado costuma ser mais simples do que montar Kodi com addons. Se insistir no Kodi, evite repositórios de listas pirata — contexto em /blog/top-apps-for-firestick-2026 e /blog/iptv-legal-portugal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Posso usar o PC e a TV ao mesmo tempo?",
        a: "Só se o plano tiver duas ou mais ligações.",
      },
      {
        q: "Preciso de uma box se já tenho PC?",
        a: "Não. O PC funciona; uma box HDMI é opcional para a sala. Veja /blog/iptv-box-portugal.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
