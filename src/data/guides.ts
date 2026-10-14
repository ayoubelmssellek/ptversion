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
      "Instalar IPTV Android Portugal: Play Store, Xtream Codes no telemóvel, tablet ou Android TV. Guia passo a passo PortugalIPTV — erros no blog de diagnóstico.",
    intro:
      "Este é o guia passo a passo de instalação IPTV Android Portugal: telemóvel, tablet, Android TV e Google TV. A PortugalIPTV é o serviço (plano e credenciais); a app é um player de terceiros. Precisa de acesso válido (plano ou teste de 24 horas) e das credenciais enviadas. Para escolher dispositivo e player, use Aplicações (/aplicacoes); para outros aparelhos, o hub de instalação. Se o login já falha (Invalid details, sem streams ou buffering), use o artigo de diagnóstico /blog/iptv-android-portugal-como-instalar — este guia não duplica esse diagnóstico.",
    needs: [
      "Dispositivo Android compatível (telemóvel, tablet, Android TV ou Google TV)",
      "Ligação à Internet estável no dispositivo (Wi‑Fi ou dados; na sala, Wi‑Fi forte ou cabo via adaptador ajuda)",
      "Conta Google / Play Store quando a loja estiver disponível no aparelho",
      "Acesso válido: plano ativo ou teste de 24 horas pedido ao suporte",
      "Credenciais PortugalIPTV (método habitual: URL do servidor, utilizador e palavra-passe — Xtream Codes)",
      "Disponibilidade exacta do player na loja pode variar com modelo e região — se a app não aparecer, veja /aplicacoes ou peça ajuda ao suporte",
    ],
    steps: [
      {
        title: "Confirmar o dispositivo e a rede",
        body: "Use um telemóvel, tablet, Android TV ou Google TV com Internet estável. Feche downloads pesados no mesmo Wi‑Fi. Guarde as credenciais à mão (email ou mensagem do suporte) antes de abrir o player.",
      },
      {
        title: "Instalar um player compatível na Play Store",
        body: "Abra a Google Play Store e procure um player com login Xtream (por exemplo IPTV Smarters ou equivalente). Em Android TV / Google TV use o teclado no ecrã. Prefira a loja oficial — evite APKs de sites desconhecidos. A disponibilidade da app pode variar; orientação de players em /aplicacoes.",
      },
      {
        title: "Abrir o player",
        body: "Abra a aplicação instalada. Se pedir permissões de rede, aceite para carregar streams. Os nomes dos menus mudam conforme o player e a versão — o importante é chegar ao ecrã de login ou de adicionar conta.",
      },
      {
        title: "Escolher o login Xtream Codes",
        body: "No ecrã inicial, escolha o método Xtream Codes / Xtream Codes API (não M3U, salvo indicação explícita do suporte). Campos típicos: nome da conta (qualquer etiqueta, ex. Casa), utilizador, palavra-passe e URL do servidor.",
      },
      {
        title: "Introduzir as credenciais do serviço",
        body: "Copie URL, utilizador e palavra-passe exactamente como recebidos — sem espaços a mais. Confirme e aguarde. Detalhe dos campos e mensagens de erro: /blog/iptv-smarters-pro-portugal.",
      },
      {
        title: "Carregar categorias e verificar a reprodução",
        body: "Aguarde o carregamento de Live TV, filmes e séries. Abra um canal em direto e, se quiser, um título VOD para validar o ecrã. Fixe favoritos para o dia-a-dia. Exemplos de catálogo em /canais.",
      },
      {
        title: "Ajustar rede e qualidade se precisar",
        body: "Se a imagem falhar, teste outro canal, baixe a qualidade no player e reduza congestão na rede. Checklist longo de buffering: /blog/iptv-nao-funciona-buffering-portugal. Cada ecrã a reproduzir conta como uma ligação (planos 1, 2 ou 3 — /precos).",
      },
    ],
    tips: [
      "Prefira planos e suporte reais a listas M3U «grátis» anónimas — costumam falhar em desporto.",
      "Login inválido: volte a copiar URL, utilizador e password do email (typos são a causa mais comum).",
      "Se as categorias não atualizarem, limpe a cache do player em Definições Android → Apps.",
      "Telemóvel e tablet partilham a mesma lógica de login; na TV o comando substitui o toque, mas o Xtream é o mesmo.",
      "Suporte 24/7 em português ajuda se a loja não listar o player ou se o login falhar após confirmar os dados.",
    ],
    sections: [
      {
        heading: "Telemóvel, tablet e Android TV — a mesma lógica",
        paragraphs: [
          "No telemóvel e no tablet o fluxo é por toque; em Android TV / Google TV usa o comando e o teclado no ecrã. A interface do player muda, mas o método importante é o mesmo: instalar um player compatível e entrar com Xtream Codes.",
          "Não precisa de repetir um guia diferente por formato — só adaptar a navegação. Se tiver duas pessoas a ver ao mesmo tempo, precisa de um plano com duas ligações. Compare em /precos.",
        ],
      },
      {
        heading: "Xtream Codes vs M3U no Android",
        paragraphs: [
          "Na PortugalIPTV o método principal é Xtream Codes (URL do servidor, utilizador e palavra-passe). M3U só quando o suporte indicar e fornecer a lista — não use ficheiros ou links M3U anónimos da Internet.",
          "Orientação de players e métodos de login: /aplicacoes. Não partilhe credenciais em grupos públicos; cada ligação é para uso conforme o plano.",
        ],
      },
      {
        heading: "Problemas comuns no Android",
        paragraphs: [
          "Invalid details / login recusado: confirme Xtream (não M3U por engano) e copie os dados de novo. Sem streams: plano inativo, teste expirado ou ligações esgotadas. Buffering: teste outro canal e a rede antes de reinstalar o player.",
          "Diagnóstico Android (erros, não instalação): /blog/iptv-android-portugal-como-instalar. Login Smarters: /blog/iptv-smarters-pro-portugal. Buffering geral: /blog/iptv-nao-funciona-buffering-portugal. Objeções gerais: /perguntas-frequentes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Funciona em telemóvel e tablet Android?",
        a: "Sim. Instale um player compatível na Play Store (quando disponível), use Xtream Codes com as credenciais do serviço e valide a reprodução. A mesma lógica aplica-se a telemóvel e tablet.",
      },
      {
        q: "Funciona em Android TV ou Google TV?",
        a: "Sim. O login Xtream é o mesmo; muda sobretudo a navegação com o comando. Se a loja da TV for limitada, veja alternativas em Aplicações (/aplicacoes) ou um Fire Stick / box na HDMI.",
      },
      {
        q: "Preciso de instalar uma aplicação?",
        a: "Sim. O serviço PortugalIPTV não é a app: o plano dá acesso; o player no Android mostra canais e VOD. São apps de terceiros — não uma «app oficial» nossa.",
      },
      {
        q: "Posso usar Xtream Codes ou M3U?",
        a: "O método recomendado é Xtream Codes. M3U só quando o suporte indicar explicitamente. Não use listas M3U grátis anónimas.",
      },
      {
        q: "O que faço se os dados de acesso forem inválidos?",
        a: "Confirme URL, utilizador e password sem espaços a mais e que escolheu Xtream Codes. Se continuar a falhar, o artigo /blog/iptv-android-portugal-como-instalar e o suporte 24/7 ajudam.",
      },
      {
        q: "Existe teste de 24 horas e garantia de 7 dias?",
        a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso.",
      },
    ],
  },
  {
    slug: "smart-tv",
    title: "IPTV Smart TV Portugal — instalação passo a passo",
    short:
      "Como instalar IPTV numa Smart TV em Portugal: loja oficial da TV, Xtream Codes e verificação no ecrã grande.",
    seoTitle: "IPTV Smart TV Portugal — Como instalar",
    seoDescription:
      "Instalar IPTV Smart TV Portugal: Samsung, LG ou Android TV, loja oficial, Xtream Codes e verificação Live/VOD. Guia passo a passo PortugalIPTV.",
    intro:
      "Este é o guia passo a passo de instalação IPTV numa Smart TV (Samsung, LG, Android TV / Google TV). A PortugalIPTV é o serviço (plano e credenciais); a app é um player de terceiros — não é a própria PortugalIPTV. Precisa de acesso válido (plano ou teste de 24 horas) e das credenciais enviadas. Para escolher dispositivo e player, use Aplicações (/aplicacoes); para outros aparelhos, o hub de instalação. Login e erros do player: /blog/iptv-smarters-pro-portugal.",
    needs: [
      "Smart TV com loja de aplicações (Samsung, LG, Android TV ou Google TV)",
      "Ligação à Internet estável (Wi‑Fi forte na sala ou cabo Ethernet ajuda)",
      "Acesso válido: plano ativo ou teste de 24 horas pedido ao suporte",
      "Credenciais PortugalIPTV (método habitual: URL do servidor, utilizador e palavra-passe — Xtream Codes)",
      "Comando da TV para navegar na loja e no player",
      "Disponibilidade exacta do player na loja pode variar com modelo e região — se a app não aparecer, veja /aplicacoes, Fire Stick ou contacte o suporte",
    ],
    steps: [
      {
        title: "Identificar a plataforma e confirmar a rede",
        body: "Confirme se a TV é Samsung (Smart Hub / Apps), LG (Content Store) ou Android TV / Google TV (Play Store). Ligue Wi‑Fi estável ou cabo Ethernet. Guarde as credenciais à mão antes de abrir o player.",
      },
      {
        title: "Abrir a loja oficial da TV",
        body: "Abra a loja de aplicações do fabricante. Prefira sempre a loja oficial da Smart TV — não use APKs de fóruns ou sites desconhecidos.",
      },
      {
        title: "Procurar e instalar um player compatível",
        body: "Pesquise um player com login Xtream (por exemplo IPTV Smarters ou equivalente disponível na sua loja). Instale apenas da loja oficial. A disponibilidade pode variar; orientação em /aplicacoes. Se a app não listar, contacte o suporte antes de qualquer instalação fora da loja.",
      },
      {
        title: "Abrir o player e escolher Xtream Codes",
        body: "Abra a aplicação instalada. Escolha Xtream Codes / Xtream Codes API (não M3U, salvo indicação explícita do suporte). Os nomes dos menus mudam conforme o player, a versão e a plataforma da TV.",
      },
      {
        title: "Introduzir as credenciais do serviço",
        body: "Campos típicos: nome da conta (qualquer etiqueta, ex. Sala), utilizador, palavra-passe e URL do servidor — exactamente como recebidos, sem espaços a mais. Alguns players podem pedir confirmação no ecrã — siga as instruções do próprio app. Detalhe de campos e erros: /blog/iptv-smarters-pro-portugal.",
      },
      {
        title: "Verificar Live TV, VOD e EPG",
        body: "Aguarde o carregamento das categorias. Abra um canal em direto e, se quiser, um título VOD. Fixe favoritos. O EPG aparece quando o canal e o player o incluem — não afirmamos cobertura a 100%. Exemplos de catálogo em /canais.",
      },
      {
        title: "Ajustar rede e desempenho se precisar",
        body: "Se a imagem falhar, teste outro canal, baixe a qualidade no player e reduza congestão na rede. Evite modos de poupança que suspendem apps. Checklist de buffering: /blog/iptv-nao-funciona-buffering-portugal. Cada ecrã a reproduzir conta como uma ligação (planos 1, 2 ou 3 — /precos).",
      },
    ],
    tips: [
      "Prefira a loja oficial da TV. Evite APKs de fóruns ou sites desconhecidos.",
      "Login inválido: volte a copiar URL, utilizador e password (typos são a causa mais comum).",
      "Cabo Ethernet ou Wi‑Fi 5 GHz na sala costuma ser mais estável do que 2,4 GHz saturado.",
      "Actualize o firmware da TV e o player quando a loja o permitir.",
      "Suporte 24/7 em português ajuda se a loja não listar o player no seu modelo.",
    ],
    sections: [
      {
        heading: "Samsung, LG e Android TV — a mesma lógica, lojas diferentes",
        paragraphs: [
          "Samsung (Tizen) e LG (webOS) usam as lojas próprias; Android TV / Google TV usam tipicamente a Play Store. Em todos os casos: instalar um player compatível na loja oficial e entrar com Xtream Codes.",
          "Não repetimos um guia completo por marca — adapte a navegação do comando. Se a TV for Android TV / Google TV e preferir o detalhe Play Store, use também /guias-instalacao/android.",
        ],
      },
      {
        heading: "Se a aplicação não aparecer na loja da TV",
        paragraphs: [
          "A disponibilidade do player varia com modelo, região e actualizações da loja. Contacte o suporte antes de instalar qualquer APK. Alternativas estáveis na HDMI: Fire Stick (/guias-instalacao/firestick) ou box Android (/guias-instalacao/android).",
          "Este guia não fornece códigos de instalação, URLs de APK nem hubs de download.",
        ],
      },
      {
        heading: "Xtream Codes vs M3U na Smart TV",
        paragraphs: [
          "Na PortugalIPTV o método principal é Xtream Codes (URL do servidor, utilizador e palavra-passe). M3U só quando o suporte indicar e fornecer a lista — não use ficheiros ou links M3U anónimos da Internet.",
          "Orientação de players e métodos de login: /aplicacoes.",
        ],
      },
      {
        heading: "Problemas comuns na Smart TV",
        paragraphs: [
          "Invalid details / login recusado: confirme Xtream (não M3U por engano) e copie os dados de novo. Sem streams: plano inativo, teste expirado ou ligações esgotadas. Buffering: teste outro canal e a rede antes de reinstalar o player. App em falta na loja: suporte ou alternativa HDMI.",
          "Login Smarters: /blog/iptv-smarters-pro-portugal. Buffering: /blog/iptv-nao-funciona-buffering-portugal. Objeções gerais: /perguntas-frequentes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Que aplicações posso usar numa Smart TV?",
        a: "Depende da loja do seu modelo (Samsung, LG ou Android TV / Google TV). Procure um player com login Xtream disponível na loja oficial — por exemplo IPTV Smarters ou equivalente. São apps de terceiros; orientação em /aplicacoes.",
      },
      {
        q: "Posso configurar com Xtream Codes?",
        a: "Sim. Xtream Codes é o método recomendado: URL do servidor, utilizador e palavra-passe no player. Detalhe dos campos e erros: /blog/iptv-smarters-pro-portugal.",
      },
      {
        q: "E se a aplicação não aparecer na loja da minha TV?",
        a: "Contacte o suporte antes de instalar qualquer APK. Alternativas na HDMI: Fire Stick ou box Android. Este guia não fornece URLs de APK nem códigos de download.",
      },
      {
        q: "Posso usar M3U?",
        a: "Só quando o suporte indicar explicitamente e fornecer a lista. Não use listas M3U grátis anónimas. Orientação em /aplicacoes.",
      },
      {
        q: "Existe teste de 24 horas e garantia de 7 dias?",
        a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso.",
      },
      {
        q: "PortugalIPTV é a mesma coisa que a app na Smart TV?",
        a: "Não. A PortugalIPTV é o serviço/subscrição. A app é um player de terceiros usado para aceder ao catálogo. Escolha de players em /aplicacoes.",
      },
    ],
  },
  {
    slug: "firestick",
    title: "IPTV Fire Stick Portugal — instalação passo a passo",
    short:
      "Como instalar IPTV no Fire Stick / Fire TV em Portugal: Amazon Appstore, Xtream Codes e verificação no ecrã grande.",
    seoTitle: "IPTV Fire Stick Portugal — Como instalar",
    seoDescription:
      "Instalar IPTV Fire Stick Portugal: Amazon Appstore, Xtream Codes e verificação Live/VOD. Guia passo a passo PortugalIPTV — erros de login no blog Smarters.",
    intro:
      "Este é o guia passo a passo de instalação IPTV no Fire Stick / Fire TV. A PortugalIPTV é o serviço (plano e credenciais); a app é um player de terceiros — não é a própria PortugalIPTV. Para escolher dispositivo e player, use Aplicações (/aplicacoes); para outros aparelhos, o hub de instalação. Campos Xtream e erros (Invalid details, etc.): /blog/iptv-smarters-pro-portugal. Comparar players: /blog/melhor-app-iptv-portugal — este guia não duplica esses artigos.",
    needs: [
      "Fire Stick ou dispositivo Fire TV compatível, ligado à TV e à Internet",
      "Conta Amazon no dispositivo (quando necessário para a Appstore)",
      "Ligação à Internet estável (Wi‑Fi forte na sala ou cabo via adaptador ajuda)",
      "Acesso válido: plano ativo ou teste de 24 horas pedido ao suporte",
      "Credenciais PortugalIPTV (método habitual: URL do servidor, utilizador e palavra-passe — Xtream Codes)",
      "Preferência pela Amazon Appstore — a disponibilidade exacta do player pode variar com modelo e região",
    ],
    steps: [
      {
        title: "Preparar o Fire Stick e a rede",
        body: "Actualize o software em Definições. Ligue Wi‑Fi estável (5 GHz quando possível) ou cabo via adaptador. Reinicie o Stick antes de instalar para libertar memória. Guarde as credenciais à mão (email ou mensagem do suporte).",
      },
      {
        title: "Abrir a Amazon Appstore",
        body: "No ecrã principal, abra a Amazon Appstore (loja oficial do Fire Stick / Fire TV). Esta é a via preferida para instalar o player — antes de qualquer instalação fora da loja.",
      },
      {
        title: "Procurar e instalar um player compatível",
        body: "Pesquise um player com login Xtream (por exemplo IPTV Smarters ou equivalente disponível na Appstore). Instale a partir da loja oficial. A disponibilidade da app pode variar; orientação de players em /aplicacoes. Comparar opções: /blog/melhor-app-iptv-portugal.",
      },
      {
        title: "Abrir o player e escolher Xtream Codes",
        body: "Abra a aplicação instalada. No ecrã de login, escolha Xtream Codes / Xtream Codes API (não M3U, salvo indicação explícita do suporte). Os nomes dos menus mudam conforme o player e a versão.",
      },
      {
        title: "Introduzir as credenciais do serviço",
        body: "Campos típicos: nome da conta (qualquer etiqueta, ex. FireStick Sala), utilizador, palavra-passe e URL do servidor — exactamente como recebidos, sem espaços a mais. Confirme e aguarde. Detalhe dos campos e mensagens de erro: /blog/iptv-smarters-pro-portugal.",
      },
      {
        title: "Verificar Live TV e VOD",
        body: "Aguarde o carregamento das categorias. Abra um canal em direto e, se quiser, um título VOD para validar o ecrã. Fixe favoritos e active o EPG nas definições do player quando disponível. Exemplos de catálogo em /canais.",
      },
      {
        title: "Ajustar rede e desempenho se precisar",
        body: "Se a imagem falhar, teste outro canal, baixe a qualidade no player e reduza apps em segundo plano. Checklist de buffering: /blog/iptv-nao-funciona-buffering-portugal. Cada ecrã a reproduzir conta como uma ligação (planos 1, 2 ou 3 — /precos).",
      },
    ],
    tips: [
      "Dê prioridade à Amazon Appstore. Evite APKs de fóruns ou sites desconhecidos.",
      "Se o login falhar, volte a copiar URL, utilizador e password (typos são a causa mais comum).",
      "Em noites de jogo, FHD estável costuma ser melhor do que forçar 4K numa rede saturada.",
      "Reinicie o Stick ou limpe a cache do player se o ecrã ficar lento.",
      "Suporte 24/7 em português ajuda se a Appstore não listar o player no seu dispositivo.",
    ],
    sections: [
      {
        heading: "Amazon Appstore vs instalação fora da loja",
        paragraphs: [
          "Dê prioridade à Amazon Appstore. Se a aplicação que pretende utilizar não estiver disponível na loja do seu dispositivo, contacte o suporte antes de instalar qualquer APK. Evite ficheiros APK encontrados em fóruns ou sites desconhecidos.",
          "Este guia não fornece códigos de Downloader nem ligações a APKs. Qualquer instalação fora da loja só deve seguir orientação do suporte — e nunca como caminho equivalente à Appstore.",
        ],
      },
      {
        heading: "Xtream Codes vs M3U no Fire Stick",
        paragraphs: [
          "Na PortugalIPTV o método principal é Xtream Codes (URL do servidor, utilizador e palavra-passe). M3U só quando o suporte indicar e fornecer a lista — não use ficheiros ou links M3U anónimos da Internet.",
          "Orientação de players e métodos de login: /aplicacoes. Não partilhe credenciais em grupos públicos; cada ligação é para uso conforme o plano.",
        ],
      },
      {
        heading: "Fire Stick vs Android box / Android TV",
        paragraphs: [
          "O Fire Stick / Fire TV segue o ecossistema Amazon (Appstore). Boxes Android TV ou Google TV com Play Store usam outro fluxo — siga /guias-instalacao/android em vez de repetir este guia.",
          "O login Xtream é o mesmo conceito; muda a loja e a navegação. Escolha o guia do dispositivo que já tem.",
        ],
      },
      {
        heading: "Problemas comuns no Fire Stick",
        paragraphs: [
          "Invalid details / login recusado: confirme Xtream (não M3U por engano) e copie os dados de novo. Sem streams: plano inativo, teste expirado ou ligações esgotadas. Buffering: teste outro canal e a rede antes de reinstalar o player.",
          "Login e erros do player: /blog/iptv-smarters-pro-portugal. Comparar apps: /blog/melhor-app-iptv-portugal. Buffering geral: /blog/iptv-nao-funciona-buffering-portugal. Objeções gerais: /perguntas-frequentes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Posso instalar no Fire Stick sem usar APK?",
        a: "Sim — e é o caminho recomendado. Instale um player compatível pela Amazon Appstore e configure com Xtream Codes. Evite APKs de fóruns ou sites desconhecidos.",
      },
      {
        q: "O que faço se a aplicação não aparecer na Amazon Appstore?",
        a: "Contacte o suporte antes de instalar qualquer APK. A disponibilidade na loja pode variar com modelo e região. Este guia não fornece códigos de Downloader nem ligações a APKs.",
      },
      {
        q: "Posso usar Xtream Codes no Fire Stick?",
        a: "Sim. Xtream Codes é o método recomendado: URL do servidor, utilizador e palavra-passe no player. Detalhe dos campos e erros: /blog/iptv-smarters-pro-portugal.",
      },
      {
        q: "Posso usar M3U?",
        a: "Só quando o suporte indicar explicitamente e fornecer a lista. Não use listas M3U grátis anónimas. Orientação em /aplicacoes.",
      },
      {
        q: "Existe teste de 24 horas e garantia de 7 dias?",
        a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso.",
      },
      {
        q: "PortugalIPTV é a mesma coisa que a app no Fire Stick?",
        a: "Não. A PortugalIPTV é o serviço/subscrição. A app é um player de terceiros usado para aceder ao catálogo. Escolha de players em /aplicacoes.",
      },
    ],
  },
  {
    slug: "ios",
    title: "IPTV iPhone Portugal — instalação passo a passo",
    short:
      "Como instalar IPTV no iPhone e iPad em Portugal: App Store, Xtream Codes e verificação no ecrã.",
    seoTitle: "IPTV iPhone Portugal — Como instalar",
    seoDescription:
      "Instalar IPTV iPhone Portugal e iPad: App Store, player compatível, Xtream Codes e verificação Live/VOD. Guia passo a passo PortugalIPTV.",
    intro:
      "Este é o guia passo a passo de instalação IPTV no iPhone e no iPad. A PortugalIPTV é o serviço (plano e credenciais); a app é um player de terceiros — não é a própria PortugalIPTV. Procure um player compatível com Xtream na App Store, por exemplo IPTV Smarters ou outra opção disponível na sua região. Precisa de acesso válido (plano ou teste de 24 horas) e das credenciais enviadas. Para escolher dispositivo e player, use Aplicações (/aplicacoes); para outros aparelhos, o hub de instalação (/guias-instalacao). Login e erros do player: /blog/iptv-smarters-pro-portugal. Hábitos e rede em iOS: /blog/iptv-portugal-iphone-ipad.",
    needs: [
      "iPhone ou iPad com acesso à App Store",
      "Apple ID ativo para instalar aplicações",
      "Ligação à Internet estável (Wi‑Fi preferível; dados móveis funcionam, mas consomem mais em HD)",
      "Acesso válido: plano ativo ou teste de 24 horas pedido ao suporte",
      "Credenciais PortugalIPTV (método habitual: URL do servidor, utilizador e palavra-passe — Xtream Codes)",
      "Disponibilidade exacta do player na App Store pode variar com região e actualizações — se a app não aparecer, veja /aplicacoes ou contacte o suporte",
    ],
    steps: [
      {
        title: "Preparar o iPhone ou iPad",
        body: "Confirme Wi‑Fi estável (ou dados móveis) e acesso à App Store com o seu Apple ID. Guarde as credenciais à mão (email ou mensagem do suporte) antes de abrir o player. Feche downloads pesados na mesma rede se puder.",
      },
      {
        title: "Abrir a App Store",
        body: "Abra a App Store e pesquise um player com login Xtream. Prefira sempre a App Store oficial — não use fontes externas, jailbreak nem instalações alternativas.",
      },
      {
        title: "Instalar e abrir o player",
        body: "Instale um player compatível (por exemplo IPTV Smarters ou equivalente disponível na sua região) e abra-o. Se o iOS pedir permissões de rede local, aceite para carregar streams. A disponibilidade pode variar; orientação em /aplicacoes.",
      },
      {
        title: "Escolher Xtream Codes",
        body: "No ecrã de login, escolha Xtream Codes / Xtream Codes API (não M3U, salvo indicação explícita do suporte). Os nomes dos menus mudam conforme o player e a versão.",
      },
      {
        title: "Introduzir as credenciais do serviço",
        body: "Campos típicos: nome da conta (qualquer etiqueta, ex. iPhone), utilizador, palavra-passe e URL do servidor — exactamente como recebidos, sem espaços a mais. Confirme e aguarde. Detalhe de campos e erros: /blog/iptv-smarters-pro-portugal.",
      },
      {
        title: "Verificar Live TV, VOD e categorias",
        body: "Aguarde o carregamento das categorias. Abra um canal em direto e, se quiser, um título VOD. Fixe favoritos. O EPG aparece quando o canal e o player o incluem — não afirmamos cobertura a 100%. Exemplos de catálogo em /canais.",
      },
      {
        title: "Confirmar rede e desempenho se precisar",
        body: "Se a imagem falhar, teste outro canal, baixe a qualidade no player e reinicie a app. Em dados móveis, prefira Wi‑Fi quando possível. Checklist de buffering: /blog/iptv-nao-funciona-buffering-portugal. Cada ecrã a reproduzir conta como uma ligação (planos 1, 2 ou 3 — /precos).",
      },
    ],
    tips: [
      "Mantenha o iOS/iPadOS e o player actualizados pela App Store.",
      "Login inválido: volte a copiar URL, utilizador e password (typos são a causa mais comum).",
      "Prefira Xtream Codes. Evite listas M3U «grátis» anónimas da Internet.",
      "Reinicie o player depois de alterar credenciais ou rede.",
      "Suporte 24/7 em português ajuda se a App Store não listar o player na sua região.",
    ],
    sections: [
      {
        heading: "iPhone e iPad — a mesma lógica",
        paragraphs: [
          "No iPhone e no iPad o caminho é o mesmo: App Store, player compatível e login Xtream Codes. No iPad, o ecrã maior facilita EPG, favoritos e VOD — não precisa de um guia diferente.",
          "Hábitos de rede e uso no dia-a-dia: /blog/iptv-portugal-iphone-ipad. Se precisar de dois ecrãs em simultâneo, veja planos com 1, 2 ou 3 ligações em /precos.",
        ],
      },
      {
        heading: "App Store e disponibilidade do player",
        paragraphs: [
          "A App Store é o caminho recomendado. Os nomes e a disponibilidade das apps podem mudar com a região e com actualizações da Apple. Se o player que procura não aparecer, escolha outro compatível com Xtream ou contacte o suporte.",
          "Orientação de players: /aplicacoes. Este guia não recomenda jailbreak nem instalações fora da App Store.",
        ],
      },
      {
        heading: "Xtream Codes vs M3U no iPhone e iPad",
        paragraphs: [
          "Na PortugalIPTV o método principal é Xtream Codes (URL do servidor, utilizador e palavra-passe). M3U só quando o suporte indicar e fornecer a lista — o suporte M3U também depende do player. Não use ficheiros ou links M3U anónimos da Internet.",
          "Orientação de players e métodos de login: /aplicacoes.",
        ],
      },
      {
        heading: "Problemas comuns no iPhone e iPad",
        paragraphs: [
          "Invalid details / login recusado: confirme Xtream (não M3U por engano) e copie os dados de novo. Sem streams: plano inativo, teste expirado ou ligações esgotadas. Buffering: teste outro canal e a rede antes de reinstalar o player. App em falta na App Store: outro player compatível, /aplicacoes ou suporte.",
          "Login Smarters: /blog/iptv-smarters-pro-portugal. Buffering: /blog/iptv-nao-funciona-buffering-portugal. Hábitos iOS: /blog/iptv-portugal-iphone-ipad. Objeções gerais: /perguntas-frequentes.",
        ],
      },
      {
        heading: "Apple TV e AirPlay (opcional)",
        paragraphs: [
          "A Apple TV é um caso tvOS/ecrã de sala separado deste guia de iPhone e iPad. Alguns players permitem AirPlay conforme a app e a rede; para instalação dedicada na televisão, use /guias-instalacao/smart-tv ou /guias-instalacao/firestick.",
        ],
      },
    ],
    faqs: [
      {
        q: "Como instalar IPTV no iPhone?",
        a: "Instale um player compatível na App Store, escolha Xtream Codes e introduza as credenciais do serviço. Valide Live TV e, se quiser, VOD. Orientação de players em /aplicacoes.",
      },
      {
        q: "Posso usar o mesmo método no iPad?",
        a: "Sim. App Store, Xtream Codes e credenciais são os mesmos; no iPad só muda o conforto do ecrã (EPG e VOD). Hábitos de uso: /blog/iptv-portugal-iphone-ipad.",
      },
      {
        q: "O que são os Xtream Codes?",
        a: "É o método recomendado: URL do servidor, utilizador e palavra-passe no player. Detalhe dos campos e erros: /blog/iptv-smarters-pro-portugal.",
      },
      {
        q: "Posso usar M3U no iPhone?",
        a: "Só quando o suporte indicar explicitamente e fornecer a lista — e se o player o permitir. Não use listas M3U grátis anónimas. Orientação em /aplicacoes.",
      },
      {
        q: "A app não aparece na App Store. O que faço?",
        a: "A disponibilidade varia com região e actualizações. Procure outro player com login Xtream, veja /aplicacoes ou contacte o suporte. Este guia não usa jailbreak nem instalações fora da App Store.",
      },
      {
        q: "Existe teste de 24 horas e garantia de 7 dias?",
        a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso. Suporte 24/7 em português.",
      },
    ],
  },
  {
    slug: "mag",
    title: "IPTV MAG Portugal — configuração passo a passo",
    short:
      "Como configurar IPTV numa box MAG ou STB em Portugal: MAC, portal do suporte e verificação Live.",
    seoTitle: "IPTV MAG Portugal — Como configurar",
    seoDescription:
      "Configurar IPTV MAG Portugal: box MAG ou STB, MAC, URL de portal fornecida pelo suporte e verificação Live. Guia passo a passo PortugalIPTV.",
    intro:
      "Este é o guia passo a passo para configurar IPTV numa box MAG ou STB com portal. A PortugalIPTV é o serviço (plano e credenciais); o firmware e o ecrã da box não são a própria PortugalIPTV. Na MAG o fluxo é por MAC e URL de portal — diferente das apps Android/iOS, onde o método habitual é Xtream Codes. Precisa de acesso válido (plano ou teste de 24 horas). Para orientação de dispositivos e players, use Aplicações (/aplicacoes); para outros aparelhos, o hub de instalação (/guias-instalacao). O suporte confirma ou envia a informação de portal necessária para o seu equipamento.",
    needs: [
      "Box MAG ou STB compatível com configuração por portal",
      "Comando da box e TV ligada por HDMI",
      "Ligação à Internet estável (cabo Ethernet costuma ser mais estável na sala; Wi‑Fi também pode servir)",
      "Acesso válido: plano ativo ou teste de 24 horas pedido ao suporte",
      "Endereço MAC (ou identificador do dispositivo) da box",
      "URL exacta de portal fornecida ou confirmada pelo suporte — não use links de fóruns",
    ],
    steps: [
      {
        title: "Preparar a MAG e a rede",
        body: "Ligue a box à TV e à Internet. Prefira cabo Ethernet quando puder. Guarde à mão o contacto do suporte e confirme que tem acesso válido (plano ou teste de 24 horas) antes de alterar o portal.",
      },
      {
        title: "Localizar o MAC do dispositivo",
        body: "Anote o endereço MAC na etiqueta da box e/ou em Definições / System / About (ou ecrã equivalente). Confirme dígito a dígito — um MAC errado impede a autorização. Não partilhe o MAC em grupos públicos.",
      },
      {
        title: "Pedir ou confirmar o portal com o suporte",
        body: "Envie o MAC ao suporte e aguarde a URL exacta de portal fornecida pelo suporte. Não invente endereços nem copie portais de fóruns ou listas anónimas. Sem esta confirmação, a box pode ficar sem canais.",
      },
      {
        title: "Abrir as definições de portal / servidores",
        body: "No ecrã da box, abra as definições de servidores ou portais. Em muitos modelos o caminho passa por Settings → System Settings → Servers → Portals, mas os nomes podem variar conforme o firmware.",
      },
      {
        title: "Introduzir a URL exacta do portal",
        body: "No campo do portal (ex. Portal 1), cole a URL exacta fornecida pelo suporte — sem espaços a mais. Pode dar um nome à conta (ex. Sala). Guarde com OK. Não use exemplos genéricos da Internet.",
      },
      {
        title: "Guardar e reiniciar o portal",
        body: "Saia das definições e reinicie o portal (Restart Portal) ou reinicie a box. Aguarde o carregamento. Se ficar em loading ou erro de autenticação, volte a confirmar MAC e URL com o suporte 24/7.",
      },
      {
        title: "Verificar Live TV e, se disponível, VOD",
        body: "Abra Live e teste um canal. Se o portal e o modelo o permitirem, explore VOD e EPG — não afirmamos cobertura a 100%. Exemplos de catálogo em /canais. Cada ecrã a reproduzir conta como uma ligação (planos 1, 2 ou 3 — /precos).",
      },
    ],
    tips: [
      "Guarde a URL exacta de portal fornecida pelo suporte num sítio privado — não em redes sociais.",
      "Confirme o MAC antes de pedir configuração; typos são a causa mais comum de portal vazio.",
      "Reinicie o portal depois de qualquer alteração de URL.",
      "Prefira cabo Ethernet na sala quando a Wi‑Fi estiver saturada.",
      "Não use portais aleatórios de fóruns. Suporte 24/7 em português ajuda se o MAC ou a URL falharem.",
    ],
    sections: [
      {
        heading: "MAG vs apps no telemóvel",
        paragraphs: [
          "Na MAG o fluxo é portal + MAC. Em Android e iPhone o método habitual é um player com Xtream Codes. Use o guia do dispositivo que está a configurar: /guias-instalacao/android ou /guias-instalacao/ios.",
          "Orientação geral de dispositivos e players: /aplicacoes. O mesmo plano pode cobrir sala e telemóvel conforme o número de ligações — compare em /precos.",
        ],
      },
      {
        heading: "Portal, Xtream Codes e M3U",
        paragraphs: [
          "Na box MAG o método correcto é a URL de portal fornecida pelo suporte, com o MAC autorizado. Nas apps móveis, a PortugalIPTV usa Xtream Codes como método principal.",
          "M3U não é o caminho principal na MAG e só deve ser usado se o suporte indicar explicitamente e o equipamento o permitir. Não use listas M3U grátis anónimas da Internet. Orientação em /aplicacoes.",
        ],
      },
      {
        heading: "Problemas comuns na MAG",
        paragraphs: [
          "MAC não reconhecido / acesso não autorizado: confirme o MAC com o suporte e aguarde a autorização no servidor. Portal não carrega: verifique Internet, a URL exacta fornecida pelo suporte e reinicie a box. Sem canais: MAC, portal e reinício — depois contacte o suporte.",
          "VOD ou EPG em falta: pode depender do portal e do modelo; confirme com o suporte. Buffering: teste outro canal e a rede; checklist: /blog/iptv-nao-funciona-buffering-portugal. Objeções gerais: /perguntas-frequentes. Alternativas na sala: /guias-instalacao/smart-tv ou /guias-instalacao/firestick.",
        ],
      },
    ],
    faqs: [
      {
        q: "Como configurar IPTV numa box MAG?",
        a: "Anote o MAC, peça ao suporte a URL exacta de portal, introduza-a nas definições de Portals, reinicie o portal e verifique Live. Orientação de dispositivos em /aplicacoes.",
      },
      {
        q: "Onde encontro o MAC da minha MAG?",
        a: "Na etiqueta da box e/ou em Definições / System / About (nomes podem variar). Confirme dígito a dígito antes de enviar ao suporte.",
      },
      {
        q: "Que portal devo colocar na MAG?",
        a: "Apenas a URL exacta fornecida ou confirmada pelo suporte PortugalIPTV. Não use links de fóruns nem invente endereços.",
      },
      {
        q: "Porque não aparecem canais depois da configuração?",
        a: "Confirme MAC autorizado, URL exacta, reinício do portal e Internet. Se continuar vazio, contacte o suporte 24/7 com o MAC.",
      },
      {
        q: "A MAG usa Xtream ou M3U?",
        a: "Na MAG o fluxo habitual é portal + MAC. Xtream Codes é o método principal nas apps Android/iOS. M3U só se o suporte indicar e o equipamento o permitir — não use listas M3U grátis anónimas.",
      },
      {
        q: "Existe teste de 24 horas e garantia de 7 dias?",
        a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar a box e a rede. Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso. Suporte 24/7 em português.",
      },
    ],
  },
  {
    slug: "windows",
    title: "IPTV Windows Portugal — instalação passo a passo",
    short:
      "Como instalar IPTV no PC Windows em Portugal: player oficial, Xtream Codes e verificação Live/VOD.",
    seoTitle: "IPTV Windows Portugal — Como instalar",
    seoDescription:
      "Instalar IPTV Windows Portugal no PC: player compatível de fonte oficial, Xtream Codes e verificação Live/VOD. Guia passo a passo PortugalIPTV.",
    intro:
      "Este é o guia passo a passo de instalação IPTV no PC Windows. A PortugalIPTV é o serviço (plano e credenciais); o player é uma aplicação de terceiros — não é a própria PortugalIPTV. Instale um player compatível com Xtream a partir do site oficial do developer ou da Microsoft Store (quando disponível), por exemplo IPTV Smarters ou equivalente indicado pelo suporte. Precisa de acesso válido (plano ou teste de 24 horas) e das credenciais enviadas. Para escolher dispositivo e player, use Aplicações (/aplicacoes); para outros aparelhos, o hub de instalação (/guias-instalacao). Login e erros do player: /blog/iptv-smarters-pro-portugal.",
    needs: [
      "PC com Windows compatível e acesso à Internet",
      "Ligação estável (Ethernet no PC de secretária ajuda; Wi‑Fi também pode servir)",
      "Acesso válido: plano ativo ou teste de 24 horas pedido ao suporte",
      "Credenciais PortugalIPTV (método habitual: URL do servidor, utilizador e palavra-passe — Xtream Codes)",
      "Player IPTV com login Xtream, descarregado de fonte oficial ou Microsoft Store quando listado",
      "Disponibilidade exacta do player pode variar — se não encontrar a app, veja /aplicacoes ou contacte o suporte",
    ],
    steps: [
      {
        title: "Preparar o PC e a rede",
        body: "Feche downloads pesados e VPNs lentas se puder. Guarde as credenciais à mão (email ou mensagem do suporte). Em portáteis, ligue à corrente em sessões longas. Prefira Ethernet quando estiver disponível.",
      },
      {
        title: "Instalar um player compatível de fonte oficial",
        body: "Descarregue um player com login Xtream a partir do site oficial do developer ou da Microsoft Store (quando a app estiver listada). Evite instaladores de fóruns ou sites desconhecidos. Orientação de players em /aplicacoes. Se a app não aparecer, contacte o suporte.",
      },
      {
        title: "Abrir o player",
        body: "Abra a aplicação instalada. Aceite permissões de rede se pedidas. Os nomes dos menus mudam conforme o player e a versão — o importante é chegar ao ecrã de login ou de adicionar conta.",
      },
      {
        title: "Escolher Xtream Codes",
        body: "No ecrã inicial, escolha Xtream Codes / Xtream Codes API (não M3U, salvo indicação explícita do suporte). Campos típicos: nome da conta (qualquer etiqueta, ex. PC), utilizador, palavra-passe e URL do servidor.",
      },
      {
        title: "Introduzir as credenciais do serviço",
        body: "Copie URL, utilizador e palavra-passe exactamente como recebidos — sem espaços a mais. Confirme e aguarde. Detalhe dos campos e mensagens de erro: /blog/iptv-smarters-pro-portugal.",
      },
      {
        title: "Verificar Live TV, VOD e categorias",
        body: "Aguarde o carregamento de Live TV, filmes e séries. Abra um canal em direto e, se quiser, um título VOD. Fixe favoritos. O EPG aparece quando o canal e o player o incluem — não afirmamos cobertura a 100%. Exemplos de catálogo em /canais.",
      },
      {
        title: "Confirmar rede e desempenho se precisar",
        body: "Se a imagem falhar, teste outro canal, baixe a qualidade no player e feche apps P2P ou VPNs lentas. Checklist de buffering: /blog/iptv-nao-funciona-buffering-portugal. Cada ecrã a reproduzir conta como uma ligação (planos 1, 2 ou 3 — /precos).",
      },
    ],
    tips: [
      "Instale apenas de fontes oficiais ou da Microsoft Store quando a app estiver listada.",
      "Login inválido: volte a copiar URL, utilizador e password (typos são a causa mais comum).",
      "Prefira Xtream Codes. Evite listas M3U «grátis» anónimas da Internet.",
      "Feche VPNs lentas e clientes P2P durante o desporto.",
      "Suporte 24/7 em português ajuda se o player não estiver disponível ou se o login falhar após confirmar os dados.",
    ],
    sections: [
      {
        heading: "Windows e macOS — a mesma lógica Xtream",
        paragraphs: [
          "Este guia concentra-se no PC Windows. Em macOS o login Xtream é o mesmo conceito: player oficial compatível e credenciais do serviço. Não precisa de um guia diferente — adapte só a instalação da app.",
          "Para telemóvel use /guias-instalacao/android ou /guias-instalacao/ios. Para a sala: /guias-instalacao/smart-tv, /guias-instalacao/firestick ou /guias-instalacao/mag.",
        ],
      },
      {
        heading: "Xtream Codes vs M3U (e VLC) no PC",
        paragraphs: [
          "Na PortugalIPTV o método principal é Xtream Codes (URL do servidor, utilizador e palavra-passe) num player dedicado. M3U só quando o suporte indicar e fornecer a lista.",
          "VLC com Open Network Stream pode servir se o suporte fornecer um link M3U, mas o EPG e a organização costumam ser mais limitados. Não use ficheiros ou links M3U anónimos da Internet. Orientação em /aplicacoes.",
        ],
      },
      {
        heading: "Problemas comuns no Windows",
        paragraphs: [
          "Invalid details / login recusado: confirme Xtream (não M3U por engano) e copie os dados de novo. Sem streams: plano inativo, teste expirado ou ligações esgotadas. Buffering: teste outro canal e a rede antes de reinstalar o player. App em falta: outro player compatível, /aplicacoes ou suporte.",
          "Login Smarters: /blog/iptv-smarters-pro-portugal. Buffering: /blog/iptv-nao-funciona-buffering-portugal. Objeções gerais: /perguntas-frequentes.",
        ],
      },
      {
        heading: "Kodi no Windows (opcional)",
        paragraphs: [
          "Um player Xtream dedicado costuma ser mais simples do que montar Kodi com addons. Se insistir no Kodi, evite repositórios de listas pirata — contexto em /blog/iptv-legal-portugal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Que player posso usar no Windows?",
        a: "Um player com login Xtream, instalado a partir do site oficial do developer ou da Microsoft Store quando estiver listado — por exemplo IPTV Smarters ou equivalente. São apps de terceiros; orientação em /aplicacoes.",
      },
      {
        q: "Como configurar com Xtream Codes no PC?",
        a: "Abra o player, escolha Xtream Codes / Xtream Codes API e introduza URL do servidor, utilizador e palavra-passe. Detalhe dos campos e erros: /blog/iptv-smarters-pro-portugal.",
      },
      {
        q: "Posso usar M3U ou VLC no Windows?",
        a: "Só quando o suporte indicar explicitamente e fornecer a lista. VLC pode abrir um link M3U, mas não é o método principal. Não use listas M3U grátis anónimas.",
      },
      {
        q: "E se o player não estiver disponível para descarregar?",
        a: "A disponibilidade varia. Escolha outro player compatível com Xtream, veja /aplicacoes ou contacte o suporte. Evite instaladores de fóruns.",
      },
      {
        q: "Posso usar o PC e a TV ao mesmo tempo?",
        a: "Sim, se o plano tiver ligações suficientes. Cada ecrã a reproduzir conta (planos 1, 2 ou 3). Compare em /precos.",
      },
      {
        q: "Existe teste de 24 horas e garantia de 7 dias?",
        a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar o PC e a rede. Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso. Suporte 24/7 em português.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
