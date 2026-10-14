import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { guides } from "@/data/guides";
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
  title: "Aplicações IPTV Portugal — Smart TV, Fire Stick e mais",
  description:
    "Aplicações IPTV Portugal: escolha o dispositivo, o player compatível e o guia de instalação. Smart TV, Android, Fire Stick, iOS, MAG e PC — PortugalIPTV.",
  path: "/aplicacoes",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Aplicações", path: "/aplicacoes" },
];

const pageFaqs = [
  {
    q: "Qual é a melhor aplicação IPTV?",
    a: "Depende do dispositivo. Em Android e em muitas Smart TVs, o IPTV Smarters (ou equivalente com Xtream Codes) é uma escolha comum. Em Android TV e Fire Stick, o TiviMate também é popular. São apps de terceiros — a PortugalIPTV é o serviço; o player só mostra o catálogo. Siga o guia do seu aparelho.",
  },
  {
    q: "Posso ver na Smart TV (Samsung, LG ou Android TV)?",
    a: "Sim. Instale um player compatível na loja da TV (quando disponível) e use as credenciais Xtream. A disponibilidade exacta da app varia com o modelo e a região — se a loja for limitada, um Fire Stick ou box Android na HDMI é uma alternativa estável. Detalhe no guia Smart TV.",
  },
  {
    q: "Como configurar no Fire Stick?",
    a: "Use a Amazon Appstore (ou o método indicado pelo suporte se a app não estiver listada). Prefira a loja oficial e evite APKs de fóruns. Depois faça login Xtream com as credenciais do email. Passo a passo no guia Fire Stick.",
  },
  {
    q: "Xtream Codes ou lista M3U?",
    a: "Na PortugalIPTV o método recomendado é Xtream Codes (URL do servidor, utilizador e palavra-passe). M3U só quando o suporte indicar explicitamente.",
  },
  {
    q: "Como funciona a box MAG?",
    a: "As boxes MAG usam tipicamente URL de portal e endereço MAC — não a mesma interface de login Xtream das apps móveis. Siga o guia MAG e peça ajuda ao suporte se precisar do portal correcto.",
  },
  {
    q: "Existe teste gratuito?",
    a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Após a compra, a garantia de 7 dias aplica-se conforme a Política de Reembolso.",
  },
  {
    q: "Quantas ligações posso usar?",
    a: "Os planos oferecem 1, 2 ou 3 ligações — o número de ecrãs a reproduzir em simultâneo. Cada stream (direto ou VOD) conta. Compare em Preços.",
  },
  {
    q: "Preciso de APK de sites desconhecidos?",
    a: "Evite. Prefira a loja oficial do dispositivo (Play Store, App Store, Amazon Appstore ou loja da Smart TV). APKs de fóruns aumentam o risco de malware e instabilidade.",
  },
  {
    q: "O que é o EPG no player?",
    a: "EPG é o guia electrónico de programação no player: ajuda a ver o que está a passar e o que vem a seguir, quando o canal e o catálogo o incluem. Não afirmamos cobertura a 100% de todos os canais.",
  },
  {
    q: "Onde estão os tutoriais de instalação?",
    a: "No hub de guias de instalação — Smart TV, Android, Fire Stick, iOS, MAG e Windows/PC. Esta página é a visão geral; os guias têm o passo a passo.",
  },
];

const deviceCards = [
  {
    title: "Smart TV",
    body: "Samsung, LG e outras com loja de aplicações. Player habitual: IPTV Smarters ou equivalente da loja, com login Xtream quando disponível.",
    href: "/guias-instalacao/smart-tv",
    cta: "Abrir guia Smart TV",
  },
  {
    title: "Android / Android TV / Google TV",
    body: "Telemóvel, tablet, Android TV e Google TV. Player habitual: IPTV Smarters na Play Store; o mesmo login Xtream serve no telemóvel e na TV.",
    href: "/guias-instalacao/android",
    cta: "Abrir guia Android",
  },
  {
    title: "Fire Stick / Fire TV",
    body: "Stick na HDMI da televisão. Players habituais: IPTV Smarters ou TiviMate — instale pela Appstore quando possível e cuide do Wi‑Fi da sala.",
    href: "/guias-instalacao/firestick",
    cta: "Abrir guia Fire Stick",
  },
  {
    title: "iPhone e iPad",
    body: "Apps compatíveis com Xtream na App Store (por exemplo IPTV Smarters). Útil em viagem ou como segundo ecrã — conta para as ligações do plano.",
    href: "/guias-instalacao/ios",
    cta: "Abrir guia iPhone e iPad",
  },
  {
    title: "MAG",
    body: "Para quem já tem STB MAG. Fluxo diferente: portal + MAC, não a UI típica de Xtream das apps móveis.",
    href: "/guias-instalacao/mag",
    cta: "Abrir guia MAG",
  },
  {
    title: "Windows / PC",
    body: "Ver no computador com um player Xtream. Útil para testar a rede antes de fixar na Smart TV; Mac também é coberto no mesmo guia.",
    href: "/guias-instalacao/windows",
    cta: "Abrir guia Windows / PC",
  },
];

export default function AppsPage() {
  return (
    <div className="section-shell py-16 md:py-24">
      <JsonLd
        data={[
          faqJsonLd(pageFaqs),
          itemListJsonLd({
            name: "Dispositivos suportados PortugalIPTV",
            description:
              "Classes de dispositivo com guia de instalação visível nesta página (não é um catálogo de software da PortugalIPTV).",
            path: "/aplicacoes",
            items: deviceCards.map((card) => ({ name: card.title })),
          }),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      {/* 1. Hero */}
      <p className="label">Dispositivos e players</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Aplicações IPTV Portugal — dispositivos e players
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
        Escolha o aparelho, identifique um player compatível e abra o guia de instalação. A PortugalIPTV é o{" "}
        <strong className="text-white">serviço</strong>; a app é o{" "}
        <strong className="text-white">player de terceiros</strong> que mostra o catálogo após o login.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/precos" className="btn btn-solid">
          Ver preços
        </Link>
        <Link href="/guias-instalacao" className="btn btn-ghost">
          Ver guias de instalação
        </Link>
        <Link href="/canais" className="btn btn-ghost">
          Ver canais
        </Link>
        <Link href="/perguntas-frequentes" className="btn btn-ghost">
          FAQ
        </Link>
      </div>
      <p className="mt-6 text-[13px] text-muted">
        Teste de 24 horas sob pedido · garantia 7 dias · suporte 24/7
      </p>

      {/* 2. Serviço vs app vs dispositivo vs credenciais */}
      <section className="mt-14" aria-labelledby="modelo-heading">
        <h2 id="modelo-heading" className="text-[24px] text-white md:text-[28px]">
          Serviço, app, dispositivo e credenciais
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-[1.6] text-slate">
          Quatro peças distintas — confundir-lhes os nomes é a causa mais comum de instalação falhada.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            {
              t: "Serviço PortugalIPTV",
              b: "A subscrição: catálogo, suporte e plano com 1, 2 ou 3 ligações. Não é uma app na loja com o nosso nome.",
            },
            {
              t: "Player / aplicação",
              b: "Software de terceiros (por exemplo IPTV Smarters ou TiviMate) que lê as credenciais e mostra canais, EPG e VOD.",
            },
            {
              t: "Dispositivo",
              b: "Onde corre o player: Smart TV, Fire Stick, Android, iPhone, MAG ou PC. Cada ecrã a reproduzir conta como uma ligação.",
            },
            {
              t: "Credenciais",
              b: "O que liga o player ao serviço: habitualmente Xtream Codes (URL, utilizador, palavra-passe). Em MAG: portal + MAC. M3U só se o suporte indicar.",
            },
          ].map((item) => (
            <article key={item.t} className="border border-line bg-surface p-6">
              <h3 className="text-[18px] text-white">{item.t}</h3>
              <p className="mt-3 text-[14px] leading-[1.45] text-slate">{item.b}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-[1.6] text-slate">
          Para a ideia geral da tecnologia, veja{" "}
          <Link href="/o-que-e-iptv" className="text-white underline-offset-4 hover:underline">
            o que é IPTV
          </Link>
          .
        </p>
      </section>

      {/* 3. Escolha o seu dispositivo */}
      <section className="mt-16" aria-labelledby="dispositivos-heading">
        <h2 id="dispositivos-heading" className="text-[24px] text-white md:text-[28px]">
          Escolha o seu dispositivo
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
          Uma subscrição PortugalIPTV funciona nestes aparelhos através de um player compatível. O limite é o número de
          ligações em simultâneo do plano (1, 2 ou 3). Os tutoriais detalhados estão nos guias — não nesta página.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {deviceCards.map((card) => (
            <article key={card.href} className="flex flex-col border border-line bg-surface p-6">
              <h3 className="text-[20px] text-white">{card.title}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.45] text-slate">{card.body}</p>
              <Link
                href={card.href}
                className="mt-5 inline-block text-[14px] font-semibold text-white underline-offset-4 hover:underline"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[14px] text-slate">
          Índice completo:{" "}
          <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
            guias de instalação
          </Link>{" "}
          ({guides.length} dispositivos).
        </p>
      </section>

      {/* 4. Smart TV */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="smart-tv-heading">
        <h2 id="smart-tv-heading" className="text-[24px] text-white md:text-[28px]">
          Smart TV — Samsung, LG e Android TV
        </h2>
        <p>
          Nas Smart TVs com loja de aplicações (Samsung, LG, Android TV / Google TV), o fluxo habitual é instalar um
          player compatível e fazer login Xtream com as credenciais do email. A app exacta disponível na loja depende do
          modelo e da região — não afirmamos que todos os aparelhos listam o mesmo player.
        </p>
        <p>
          Se a loja for limitada, um Fire Stick ou box Android na HDMI costuma ser a alternativa mais estável. O passo a
          passo está no{" "}
          <Link href="/guias-instalacao/smart-tv" className="text-white underline-offset-4 hover:underline">
            guia Smart TV
          </Link>
          .
        </p>
      </section>

      {/* 5. Fire Stick */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="firestick-heading">
        <h2 id="firestick-heading" className="text-[24px] text-white md:text-[28px]">
          Fire Stick e Android box
        </h2>
        <p>
          O Fire Stick liga-se à HDMI da televisão e usa a Amazon Appstore. IPTV Smarters e TiviMate são opções
          frequentes neste ecossistema. Prefira a loja oficial; não mantemos um hub de APKs para download.
        </p>
        <p>
          Detalhe de instalação:{" "}
          <Link href="/guias-instalacao/firestick" className="text-white underline-offset-4 hover:underline">
            guia Fire Stick
          </Link>
          . Comparação alargada de players:{" "}
          <Link href="/blog/melhor-app-iptv-portugal" className="text-white underline-offset-4 hover:underline">
            melhores apps IPTV (Fire Stick)
          </Link>
          .
        </p>
      </section>

      {/* 6. Android */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="android-heading">
        <h2 id="android-heading" className="text-[24px] text-white md:text-[28px]">
          Android — telemóvel, tablet, Android TV e Google TV
        </h2>
        <p>
          No telemóvel, no tablet e na Android TV / Google TV o login Xtream é o mesmo tipo de fluxo: instalar o player
          na Play Store (por exemplo IPTV Smarters), introduzir URL, utilizador e palavra-passe, e carregar categorias.
          Dois ecrãs ao mesmo tempo pedem um plano com duas ligações.
        </p>
        <p>
          <Link href="/guias-instalacao/android" className="text-white underline-offset-4 hover:underline">
            Abrir guia Android
          </Link>
          .
        </p>
      </section>

      {/* 7. iOS */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="ios-heading">
        <h2 id="ios-heading" className="text-[24px] text-white md:text-[28px]">
          iPhone e iPad
        </h2>
        <p>
          Na App Store, escolha um player compatível com Xtream Codes e introduza as credenciais do email. Útil em
          viagem ou como segundo ecrã — cada stream conta para as ligações do plano.
        </p>
        <p>
          Apple TV (tvOS) pode funcionar quando existir um player adequado na App Store da sua região; se não estiver
          disponível, use Fire Stick / Android TV na sala ou o iPhone com AirPlay como recurso. Não garantimos
          disponibilidade em todos os países ou modelos.
        </p>
        <p>
          <Link href="/guias-instalacao/ios" className="text-white underline-offset-4 hover:underline">
            Abrir guia iPhone, iPad e Apple TV
          </Link>
          .
        </p>
      </section>

      {/* 8. MAG */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="mag-heading">
        <h2 id="mag-heading" className="text-[24px] text-white md:text-[28px]">
          MAG e STB
        </h2>
        <p>
          As boxes MAG e muitos STB usam <strong className="text-white">portal + endereço MAC</strong> — não a mesma
          interface de “Xtream Codes API” das apps no telemóvel. Precisa da URL de portal correcta e do MAC do
          equipamento; o suporte ajuda se migrar de uma app para MAG.
        </p>
        <p>
          <Link href="/guias-instalacao/mag" className="text-white underline-offset-4 hover:underline">
            Abrir guia MAG
          </Link>
          .
        </p>
      </section>

      {/* 9. PC / Mac */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="pc-heading">
        <h2 id="pc-heading" className="text-[24px] text-white md:text-[28px]">
          Windows / PC e Mac
        </h2>
        <p>
          No computador, prefira um player com suporte Xtream Codes. O VLC pode servir como alternativa se o suporte
          enviar um link M3U — o EPG costuma ser mais limitado face a um player dedicado. O PC conta como uma ligação,
          igual a uma Smart TV.
        </p>
        <p>
          <Link href="/guias-instalacao/windows" className="text-white underline-offset-4 hover:underline">
            Abrir guia Windows / PC (inclui macOS)
          </Link>
          .
        </p>
      </section>

      {/* 10. Players + comparison */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="players-heading">
        <h2 id="players-heading" className="text-[24px] text-white md:text-[28px]">
          Players recomendados (terceiros)
        </h2>
        <p>
          Os nomes abaixo são <strong className="text-white">aplicações de terceiros</strong>. A PortugalIPTV não as
          publica, não as possui e não as apresenta como “app oficial PortugalIPTV”. Servem apenas para aceder ao
          serviço com as suas credenciais.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">IPTV Smarters (Pro)</strong> — opção frequente em Android, iOS e várias Smart
            TVs; login Xtream Codes.
          </li>
          <li>
            <strong className="text-white">TiviMate</strong> — forte em Android TV e Fire Stick (verifique edição
            gratuita vs paga na loja).
          </li>
          <li>
            <strong className="text-white">Players da loja da TV</strong> — alguns fabricantes têm apps compatíveis com
            Xtream ou M3U; o suporte indica a opção se a loja for limitada.
          </li>
          <li>
            <strong className="text-white">Portal MAG / STB</strong> — fluxo próprio (portal + MAC), não a UI Smarters.
          </li>
        </ul>
        <p>
          Login Smarters em detalhe:{" "}
          <Link href="/blog/iptv-smarters-pro-portugal" className="text-white underline-offset-4 hover:underline">
            IPTV Smarters Pro Portugal
          </Link>
          .
        </p>
      </section>

      <section className="mt-16" aria-labelledby="apps-compare-heading">
        <h2 id="apps-compare-heading" className="text-[24px] text-white md:text-[28px]">
          Qual app escolher? — comparativo rápido
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
          Resumo dos players já referidos neste hub. Instale sempre pela loja oficial do dispositivo — não publicamos
          APKs nem páginas de download.
        </p>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="w-full min-w-[36rem] border-collapse text-left text-[14px]">
            <caption className="border-b border-line bg-surface px-4 py-3 text-left text-[13px] text-slate">
              Comparativo de players de terceiros por dispositivo e método de login
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface">
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Player
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Melhor para
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Login
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Nota
                </th>
              </tr>
            </thead>
            <tbody className="text-slate">
              <tr className="border-b border-line">
                <th scope="row" className="px-4 py-3 font-medium text-white">
                  IPTV Smarters (Pro)
                </th>
                <td className="px-4 py-3">Android, iOS, várias Smart TVs</td>
                <td className="px-4 py-3">Xtream Codes</td>
                <td className="px-4 py-3">Escolha frequente no suporte — app de terceiros</td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="px-4 py-3 font-medium text-white">
                  TiviMate
                </th>
                <td className="px-4 py-3">Android TV, Fire Stick</td>
                <td className="px-4 py-3">Xtream Codes</td>
                <td className="px-4 py-3">Verifique edição gratuita vs paga na loja</td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="px-4 py-3 font-medium text-white">
                  Players da loja da TV
                </th>
                <td className="px-4 py-3">Samsung, LG e similares</td>
                <td className="px-4 py-3">Xtream ou M3U (conforme app)</td>
                <td className="px-4 py-3">Disponibilidade varia com modelo e região</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-white">
                  Portal MAG / STB
                </th>
                <td className="px-4 py-3">Box MAG e STB compatíveis</td>
                <td className="px-4 py-3">URL de portal + MAC</td>
                <td className="px-4 py-3">
                  Veja o{" "}
                  <Link href="/guias-instalacao/mag" className="text-white underline-offset-4 hover:underline">
                    guia MAG
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-2xl text-[14px] text-slate">
          Depois de escolher o player, siga o{" "}
          <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
            guia do seu dispositivo
          </Link>
          . Credenciais: após o plano em{" "}
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Preços
          </Link>
          .
        </p>
      </section>

      {/* 11. Xtream / M3U / portal */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="login-heading">
        <h2 id="login-heading" className="text-[24px] text-white md:text-[28px]">
          Xtream Codes, M3U e portal MAG
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Xtream Codes</strong> — método recomendado: URL do servidor, utilizador e
            palavra-passe (sem espaços extra).
          </li>
          <li>
            <strong className="text-white">M3U</strong> — só quando o suporte indicar explicitamente.
          </li>
          <li>
            <strong className="text-white">Portal MAG</strong> — URL de portal + MAC do equipamento; fluxo distinto das
            apps móveis.
          </li>
        </ul>
      </section>

      {/* 12. EPG, VOD, connections */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="epg-vod-heading">
        <h2 id="epg-vod-heading" className="text-[24px] text-white md:text-[28px]">
          EPG, VOD e ligações
        </h2>
        <p>
          Depois do login, o player mostra canais em direto, o <strong className="text-white">EPG</strong> (guia de
          programação, quando disponível) e, no mesmo serviço, a biblioteca{" "}
          <strong className="text-white">VOD</strong> (filmes e séries sob pedido). Confirme sempre o catálogo ativo na
          sua conta — veja também{" "}
          <Link href="/canais" className="text-white underline-offset-4 hover:underline">
            Canais
          </Link>
          .
        </p>
        <p>
          Os planos têm <strong className="text-white">1, 2 ou 3 ligações</strong>: quantos ecrãs podem reproduzir ao
          mesmo tempo. Dois streams (por exemplo sala + telemóvel) pedem um plano de 2 ligações. Detalhe em{" "}
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Preços
          </Link>
          .
        </p>
      </section>

      {/* 13. Como começar */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="comecar-heading">
        <h2 id="comecar-heading" className="text-[24px] text-white md:text-[28px]">
          Como começar
        </h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li>
            Opcional: peça o <strong className="text-white">teste de 24 horas</strong> ao suporte para validar dispositivo
            e rede.
          </li>
          <li>
            Escolha o plano em{" "}
            <Link href="/precos" className="text-white underline-offset-4 hover:underline">
              Preços
            </Link>{" "}
            (1, 2 ou 3 ligações) e conclua o pagamento.
          </li>
          <li>Receba as credenciais por email e guarde-as.</li>
          <li>Instale um player compatível pela loja oficial do seu aparelho.</li>
          <li>
            Siga o{" "}
            <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
              guia do dispositivo
            </Link>{" "}
            — Xtream Codes (ou portal MAG, se for o caso).
          </li>
          <li>Carregue as categorias, fixe favoritos e comece a ver.</li>
        </ol>
      </section>

      {/* 14. Problemas comuns */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="problemas-heading">
        <h2 id="problemas-heading" className="text-[24px] text-white md:text-[28px]">
          Problemas comuns
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Invalid details</strong> — erro de digitação na URL ou palavra-passe, ou tipo
            de login errado (M3U vs Xtream).
          </li>
          <li>
            <strong className="text-white">Buffering</strong> — quase sempre rede ou Wi‑Fi; veja o checklist no blog.
          </li>
          <li>
            <strong className="text-white">Sem streams</strong> — plano inativo ou ligações esgotadas (outro ecrã a usar
            a conta).
          </li>
          <li>
            <strong className="text-white">APKs desconhecidos</strong> — evite; prefira a loja oficial e o suporte.
          </li>
        </ul>
        <p>
          Checklist:{" "}
          <Link
            href="/blog/iptv-nao-funciona-buffering-portugal"
            className="text-white underline-offset-4 hover:underline"
          >
            IPTV não funciona / buffering
          </Link>
          . Mais respostas:{" "}
          <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
            FAQ
          </Link>
          .
        </p>
      </section>

      {/* 15. FAQ */}
      <section className="mt-16" aria-labelledby="faq-apps-heading">
        <h2 id="faq-apps-heading" className="text-[24px] text-white md:text-[28px]">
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

      {/* 16. Continua a explorar */}
      <div className="mt-16">
        <RelatedContent
          title="Continua a explorar"
          links={[
            {
              href: "/guias-instalacao",
              label: "Guias de instalação",
              description: "Passo a passo por Smart TV, Android, Fire Stick, iOS e MAG.",
            },
            {
              href: "/precos",
              label: "Preços e planos",
              description: "1, 2 ou 3 ligações — escolha o plano certo.",
            },
            {
              href: "/canais",
              label: "Catálogo de canais",
              description: "Canais PT, desporto e VOD.",
            },
            {
              href: "/o-que-e-iptv",
              label: "O que é IPTV",
              description: "Como funciona o serviço e o player.",
            },
            {
              href: "/perguntas-frequentes",
              label: "FAQ geral",
              description: "Instalação, buffering e suporte.",
            },
            {
              href: "/sobre-nos",
              label: "Sobre nós",
              description: "Operação, suporte e transparência.",
            },
            {
              href: "/blog/iptv-smarters-pro-portugal",
              label: "IPTV Smarters Pro Portugal",
              description: "Login Xtream e erros comuns.",
            },
            {
              href: "/blog/melhor-app-iptv-portugal",
              label: "Melhores apps IPTV",
              description: "Comparar players no Fire Stick.",
            },
            {
              href: "/blog/iptv-nao-funciona-buffering-portugal",
              label: "Buffering / IPTV não funciona",
              description: "Checklist de rede e player.",
            },
            {
              href: "/blog/iptv-legal-portugal",
              label: "IPTV e legalidade em Portugal",
              description: "Contexto útil antes de decidir.",
            },
          ]}
        />
      </div>

      {/* 17. Closing CTA */}
      <section className="mt-16 border border-line bg-surface p-8 md:p-10">
        <h2 className="text-[24px] text-white">Pronto para configurar o seu dispositivo?</h2>
        <p className="mt-3 max-w-2xl text-[15px] text-slate">
          Escolha o plano com as ligações certas, peça o teste de 24 horas se quiser validar a rede, e siga o guia do seu
          aparelho. Conta com garantia de 7 dias após a compra e suporte 24/7.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/precos" className="btn btn-solid">
            Ver planos
          </Link>
          <Link href="/guias-instalacao" className="btn btn-ghost">
            Ver guias de instalação
          </Link>
        </div>
      </section>
    </div>
  );
}
