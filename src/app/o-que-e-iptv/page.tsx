import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "O que é IPTV — como funciona em Portugal",
  description:
    "O que é IPTV e como funciona: definição, requisitos de internet, dispositivos compatíveis, IPTV vs cabo e VOD, e uso responsável. Guia PortugalIPTV em português de Portugal.",
  path: "/o-que-e-iptv",
});

const pageFaqs = [
  {
    q: "O que é IPTV?",
    a: "IPTV (Internet Protocol Television) é televisão e conteúdos áudio-visuais entregues pela Internet até um leitor (app) no seu dispositivo, em vez de um cabo coaxial ou sinal satélite tradicional da operadora.",
  },
  {
    q: "Como funciona o IPTV?",
    a: "Com um plano ativo, recebe credenciais (em regra Xtream Codes), instala um player compatível, inicia sessão e carrega canais em direto, EPG e, quando incluído, VOD. Cada ecrã a reproduzir conta para o número de ligações do plano.",
  },
  {
    q: "Que velocidade de internet é recomendada?",
    a: "Para Full HD, na prática recomenda-se cerca de 15–20 Mbps estáveis no dispositivo. Para 4K, idealmente 25 Mbps ou mais. Wi‑Fi 5 GHz ou cabo na sala reduz buffering — é orientação prática, não uma garantia absoluta.",
  },
  {
    q: "IPTV é igual a Netflix ou streaming VOD?",
    a: "Não. O streaming VOD é sobretudo catálogo sob pedido. O IPTV inclui canais em direto (programação linear). A PortugalIPTV combina canais ao vivo com VOD (mais de 200.000 filmes e mais de 40.000 séries) no mesmo serviço pago.",
  },
  {
    q: "Quais dispositivos posso usar?",
    a: "Smart TV, Fire Stick, Android / Google TV, telemóvel e tablet (Android ou iOS), computador e boxes MAG quando aplicável — com um player compatível. Veja aplicações e os guias de instalação.",
  },
  {
    q: "Preciso de uma aplicação?",
    a: "Sim. O serviço e o player são conceitos separados: o plano dá-lhe acesso; a app no dispositivo lê as credenciais e mostra canais, EPG e VOD.",
  },
  {
    q: "Posso usar uma lista M3U grátis?",
    a: "Listas anónimas partilhadas não são o mesmo que um serviço com suporte. A PortugalIPTV não publica listas M3U grátis — trabalha com planos, ativação e apoio em português.",
  },
  {
    q: "O IPTV é legal?",
    a: "A tecnologia IPTV, por si só, é um protocolo de entrega pela Internet. A conformidade de um serviço concreto depende da origem dos conteúdos, das autorizações aplicáveis e da lei. Não afirmamos legalidade absoluta; não posicionamos listas M3U anónimas como o nosso modelo. Consulte os Termos e o artigo sobre riscos das listas grátis.",
  },
  {
    q: "Quantas ligações posso utilizar?",
    a: "Os planos PortugalIPTV oferecem 1, 2 ou 3 ligações — o número de ecrãs que pode usar em simultâneo. Escolha conforme a casa em Preços.",
  },
  {
    q: "Como posso começar?",
    a: "Compare planos em Preços, conclua o pagamento, receba as credenciais e configure um player no dispositivo. Os guias de instalação e o hub de aplicações ajudam passo a passo; o suporte 24/7 responde se precisar.",
  },
  {
    q: "O teste grátis dura quanto tempo?",
    a: "Pode pedir um teste de 24 horas ao suporte antes de pagar, para validar dispositivo e rede. Não é um período ilimitado «grátis».",
  },
  {
    q: "Existe garantia?",
    a: "Sim. Após a compra, aplica-se a garantia de 7 dias nos termos da Política de Reembolso.",
  },
];

const compareRows = [
  {
    topic: "Entrega do sinal",
    iptv: "Pela Internet (IP) até ao player",
    cabo: "Rede/cabo da operadora",
    satelite: "Antena e satélite",
  },
  {
    topic: "Dependência da rede",
    iptv: "Depende da sua ligação e Wi‑Fi",
    cabo: "Infraestrutura da operadora",
    satelite: "Sinal satélite + instalação",
  },
  {
    topic: "Hardware",
    iptv: "Dispositivo que já tem + app",
    cabo: "Decoder / box da operadora",
    satelite: "Antena + receptor",
  },
  {
    topic: "Flexibilidade de ecrãs",
    iptv: "Smart TV, Fire Stick, telemóvel, etc.",
    cabo: "Mais centrado no decoder",
    satelite: "Tipicamente TV com receptor",
  },
  {
    topic: "Mobilidade",
    iptv: "Possível noutros ecrãs com ligações",
    cabo: "Limitada ao pack doméstico",
    satelite: "Instalação fixa",
  },
  {
    topic: "Conteúdo típico",
    iptv: "Canais em direto + VOD no plano",
    cabo: "Canais do pacote contratado",
    satelite: "Canais do pacote / bouquet",
  },
];

export default function OQueEIptvPage() {
  return (
    <div className="section-shell py-16 md:py-24">
      <JsonLd data={faqJsonLd(pageFaqs)} />
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "O que é IPTV", path: "/o-que-e-iptv" },
        ]}
      />

      {/* 1. Hero */}
      <p className="label">Guia essencial</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        O que é IPTV — explicação clara
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-slate">
        Este guia explica o que é IPTV, como funciona no dia-a-dia, o que precisa em casa, as diferenças face ao cabo, ao
        satélite e ao streaming VOD, e como a PortugalIPTV encaixa nesse modelo — sem jargão desnecessário.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/canais" className="btn btn-ghost">
          Ver os canais disponíveis
        </Link>
        <Link href="/aplicacoes" className="btn btn-ghost">
          Ver aplicações compatíveis
        </Link>
        <Link href="/precos" className="btn btn-solid">
          Consultar os nossos planos
        </Link>
      </div>
      <p className="mt-6 text-[13px] text-muted">
        Teste de 24 horas sob pedido · suporte 24/7 · garantia 7 dias após compra
      </p>

      {/* 2. O que é IPTV */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="definicao-heading">
        <h2 id="definicao-heading" className="text-[24px] text-white md:text-[28px]">
          O que é IPTV?
        </h2>
        <p>
          IPTV significa <strong className="text-white">Internet Protocol Television</strong>: televisão e conteúdos
          áudio-visuais entregues através da Internet (protocolo IP). Em vez de o sinal chegar sobretudo por cabo coaxial
          ou satélite da operadora clássica, os dados chegam ao seu router e, a partir daí, a um leitor (aplicação) no
          televisor, box, telemóvel ou computador.
        </p>
        <p>
          Na prática, o IPTV permite ver <strong className="text-white">canais em direto</strong> — a programação linear
          a que está habituado (notícias, desporto, generalistas). Muitos serviços modernos, incluindo a PortugalIPTV,
          combinam esses canais com uma biblioteca <strong className="text-white">VOD</strong> (filmes e séries sob
          pedido) no mesmo plano.
        </p>
        <p>
          Importa distinguir a <strong className="text-white">tecnologia</strong> (entrega por IP) do{" "}
          <strong className="text-white">modelo de serviço</strong> concreto. A palavra “IPTV” descreve o meio de
          entrega; o que define se um serviço específico é adequado e responsável é a origem dos conteúdos e as
          condições do fornecedor. Não afirmamos legalidade absoluta só porque se usa o termo IPTV.
        </p>
      </section>

      {/* 3. Como funciona */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="como-funciona-heading">
        <h2 id="como-funciona-heading" className="text-[24px] text-white md:text-[28px]">
          Como funciona o IPTV?
        </h2>
        <p>
          O serviço e o player são coisas diferentes. O plano dá-lhe acesso (credenciais). A aplicação no dispositivo lê
          essas credenciais e mostra canais, guia TV e VOD. Na PortugalIPTV o método habitual é{" "}
          <strong className="text-white">Xtream Codes</strong> (URL do servidor, utilizador e palavra-passe).
        </p>
        <ol className="mt-6 space-y-4">
          {[
            {
              t: "Escolher um plano",
              b: "Compare duração e número de ligações (1, 2 ou 3) em Preços — conforme quantos ecrãs quer usar em simultâneo.",
            },
            {
              t: "Receber as credenciais",
              b: "Após a confirmação do pagamento, recebe os dados de acesso por canais privados (por exemplo email).",
            },
            {
              t: "Configurar um player compatível",
              b: "Instale uma aplicação adequada no seu dispositivo, de preferência a partir da loja oficial do aparelho.",
            },
            {
              t: "Iniciar sessão e carregar o serviço",
              b: "Introduza Xtream Codes (ou o método indicado para MAG). O player descarrega categorias e o guia.",
            },
            {
              t: "Canais, EPG e VOD",
              b: "Navegue canais em direto, o EPG (grelha de programação) e, quando incluído no plano, a biblioteca VOD.",
            },
            {
              t: "Respeitar as ligações do plano",
              b: "Cada ecrã a reproduzir conta para o limite de 1, 2 ou 3 ligações. Ultrapassar esse limite degrada a experiência.",
            },
          ].map((step, i) => (
            <li key={step.t} className="border-t border-line pt-4">
              <p className="micro text-white">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-[17px] text-white">{step.t}</h3>
              <p className="mt-2 text-[14px] leading-[1.5] text-slate">{step.b}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          Detalhe por aparelho:{" "}
          <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
            aplicações IPTV
          </Link>{" "}
          e{" "}
          <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
            guias de instalação
          </Link>
          .
        </p>
      </section>

      {/* 4. O que é necessário */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="necessario-heading">
        <h2 id="necessario-heading" className="text-[24px] text-white md:text-[28px]">
          O que é necessário para utilizar IPTV?
        </h2>
        <p>
          Quatro elementos práticos: internet estável, um dispositivo compatível, uma aplicação/player e um plano ativo.
          A qualidade no ecrã depende do serviço e também da sua rede, do Wi‑Fi, do desempenho do aparelho e da resolução
          escolhida.
        </p>
        <h3 className="pt-2 text-[18px] text-white">Ligação à Internet</h3>
        <p>
          Uma ligação estável é o fator que mais influencia a fluidez. Para Full HD, na prática recomenda-se cerca de
          15–20 Mbps estáveis no dispositivo; para 4K, idealmente 25 Mbps ou mais. Isto é orientação útil — não uma
          garantia absoluta para todas as casas. Evite saturar o Wi‑Fi com downloads grandes durante o jogo.
        </p>
        <h3 className="text-[18px] text-white">Dispositivo compatível</h3>
        <p>
          Smart TV, Fire Stick, box Android, telemóvel, tablet ou computador — o que já tem em casa costuma bastar. Não é
          obrigatório comprar hardware novo só para começar.
        </p>
        <h3 className="text-[18px] text-white">Aplicação / player IPTV</h3>
        <p>
          Precisa de um leitor que aceite as credenciais do serviço. Sem player configurado, as credenciais sozinhas não
          mostram televisão no ecrã.
        </p>
        <h3 className="text-[18px] text-white">Conta / plano ativo</h3>
        <p>
          As credenciais pertencem ao plano. Partilhar além das ligações contratadas (1, 2 ou 3) pode violar os termos e
          piora a experiência para todos os ecrãs.
        </p>
      </section>

      {/* 5. Dispositivos e aplicações */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="dispositivos-heading">
        <h2 id="dispositivos-heading" className="text-[24px] text-white md:text-[28px]">
          Dispositivos e aplicações
        </h2>
        <p>
          O ecossistema habitual em Portugal inclui Smart TV (Samsung, LG e outras com loja de apps), Amazon Fire Stick /
          Fire TV, Android TV e Google TV, telemóveis e tablets Android ou iOS, computadores e boxes MAG quando a sua
          configuração o exige.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Smart TV — instale o player na loja da televisão</li>
          <li>Fire Stick e boxes Android — app + login Xtream</li>
          <li>iOS / Android (telemóvel e tablet) — útil em casa ou em deslocação, contando para as ligações</li>
          <li>PC — player compatível no computador</li>
          <li>MAG — acesso por portal quando indicado pelo suporte</li>
        </ul>
        <p>
          Esta página não substitui o hub completo: veja a matriz e recomendações em{" "}
          <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
            aplicações IPTV
          </Link>{" "}
          e os passos em{" "}
          <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
            guias de instalação
          </Link>
          .
        </p>
      </section>

      {/* 6. IPTV vs cabo vs satélite */}
      <section className="mt-14 space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="comparar-heading">
        <h2 id="comparar-heading" className="max-w-3xl text-[24px] text-white md:text-[28px]">
          IPTV vs cabo vs satélite
        </h2>
        <p className="max-w-3xl">
          Três caminhos comuns para ver televisão em Portugal. Nenhum é “sempre melhor” — depende da sua casa, da rede e
          do que valoriza (flexibilidade de ecrãs, instalação, mobilidade). Não comparamos preços de operadoras aqui.
        </p>
        <div className="mt-8 overflow-x-auto border border-line">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px] md:text-[14px]">
            <caption className="border-b border-line bg-surface px-4 py-3 text-left text-[13px] text-slate">
              Comparação objetiva: IPTV, TV por cabo e satélite
            </caption>
            <thead>
              <tr className="border-b border-line bg-surface">
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Tema
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  IPTV
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Cabo
                </th>
                <th scope="col" className="px-4 py-3 font-medium text-white">
                  Satélite
                </th>
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.topic} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-4 py-3 align-top font-medium text-white">
                    {row.topic}
                  </th>
                  <td className="px-4 py-3 align-top text-slate">{row.iptv}</td>
                  <td className="px-4 py-3 align-top text-slate">{row.cabo}</td>
                  <td className="px-4 py-3 align-top text-slate">{row.satelite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl pt-2">
          Resumo honesto: o IPTV ganha em flexibilidade de dispositivos e em combinar direto + VOD num plano pago; perde
          se a sua Internet ou Wi‑Fi forem instáveis. Cabo e satélite dependem menos da sua fibra doméstica, mas costumam
          ser menos livres nos ecrãs e no hardware.
        </p>
      </section>

      {/* 7. IPTV vs VOD */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="vs-vod-heading">
        <h2 id="vs-vod-heading" className="text-[24px] text-white md:text-[28px]">
          IPTV vs streaming VOD
        </h2>
        <p>
          Muita gente pergunta se IPTV é “o mesmo que Netflix”. Não. As plataformas de streaming clássicas são sobretudo{" "}
          <strong className="text-white">VOD</strong> — escolhe o título e vê quando quiser. O{" "}
          <strong className="text-white">IPTV</strong> inclui <strong className="text-white">canais em direto</strong>:
          a grelha corre a horas certas (jornal, jogo, reality).
        </p>
        <p>
          Um serviço IPTV completo pode juntar os dois mundos: linear ao vivo e biblioteca sob pedido. Na PortugalIPTV o
          catálogo inclui mais de 45.000 canais em direto, mais de 200.000 filmes e mais de 40.000 séries — sempre
          sujeito ao plano ativo e às atualizações do catálogo; nenhum título ou canal está garantido para sempre.
        </p>
        <p>
          Exemplos do que encontra no serviço:{" "}
          <Link href="/canais" className="text-white underline-offset-4 hover:underline">
            canais e desporto
          </Link>
          .
        </p>
      </section>

      {/* 8. Vantagens e limitações */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="vantagens-heading">
        <h2 id="vantagens-heading" className="text-[24px] text-white md:text-[28px]">
          Vantagens e limitações
        </h2>
        <p>
          Um guia útil mostra os dois lados. Isto não é uma página de “vantagens” isolada — é o equilíbrio para decidir
          com informação.
        </p>
        <h3 className="text-[18px] text-white">Vantagens típicas</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>Canais em direto e VOD no mesmo serviço pago</li>
          <li>Uso em vários tipos de dispositivo com o mesmo tipo de login</li>
          <li>Planos com 1, 2 ou 3 ligações para adaptar à casa</li>
          <li>EPG (guia TV) no player</li>
          <li>Catálogo amplo (+45.000 canais · +200.000 filmes · +40.000 séries)</li>
          <li>Suporte 24/7 em português</li>
        </ul>
        <h3 className="text-[18px] text-white">Limitações honestas</h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>Wi‑Fi fraco ou partilhado provoca buffering — muitas vezes é rede, não “falta de canais”</li>
          <li>4K só quando a fonte, o dispositivo e a ligação aguentam</li>
          <li>O catálogo pode mudar; confirme canais importantes no serviço ativo</li>
          <li>
            Disponibilidade de 99,9% é um compromisso do serviço — não significa que a sua rede local nunca
            tenha problemas
          </li>
          <li>A qualidade do player e do aparelho também conta</li>
        </ul>
        <p>
          Problemas de carregamento? Veja o{" "}
          <Link
            href="/blog/iptv-nao-funciona-buffering-portugal"
            className="text-white underline-offset-4 hover:underline"
          >
            checklist de buffering
          </Link>{" "}
          e o{" "}
          <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
            FAQ
          </Link>
          .
        </p>
      </section>

      {/* 9. PortugalIPTV na prática */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="pratica-heading">
        <h2 id="pratica-heading" className="text-[24px] text-white md:text-[28px]">
          PortugalIPTV na prática
        </h2>
        <p>
          A PortugalIPTV é um <strong className="text-white">serviço IPTV pago</strong> — não um repositório de listas
          M3U grátis. Escolhe o plano, recebe credenciais, configura um player e vê canais PT, desporto e VOD com apoio
          em português.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { t: "+45.000", d: "Canais em direto" },
            { t: "+200.000", d: "Filmes (VOD)" },
            { t: "+40.000", d: "Séries (VOD)" },
            { t: "99,9%", d: "Disponibilidade" },
            { t: "24/7", d: "Suporte" },
            { t: "1 · 2 · 3", d: "Ligações" },
          ].map((item) => (
            <li key={item.d} className="border border-line bg-deep px-5 py-5">
              <p className="text-[24px] tracking-[-0.4px] text-white">{item.t}</p>
              <p className="mt-1 text-[13px] text-slate">{item.d}</p>
            </li>
          ))}
        </ul>
        <p>
          Packs em destaque a €25, €45, €89 e €104 conforme duração e ligações — grelha completa em{" "}
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Preços
          </Link>
          . Pode pedir o <strong className="text-white">teste de 24 horas</strong> ao suporte antes de pagar; após a
          compra, a <strong className="text-white">garantia de 7 dias</strong> aplica-se conforme a{" "}
          <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
            Política de Reembolso
          </Link>
          . Quem somos e como operamos:{" "}
          <Link href="/sobre-nos" className="text-white underline-offset-4 hover:underline">
            Sobre nós
          </Link>
          .
        </p>
      </section>

      {/* 10. Uso responsável */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate" aria-labelledby="legal-heading">
        <h2 id="legal-heading" className="text-[24px] text-white md:text-[28px]">
          Uso responsável e legalidade
        </h2>
        <p>
          IPTV é uma tecnologia de entrega de conteúdos pela Internet. A conformidade de um serviço concreto depende da
          origem dos conteúdos, das autorizações aplicáveis e da lei vigente — não do simples uso da palavra “IPTV”.
        </p>
        <p>
          Por isso não escrevemos “100% legal” nem garantias absolutas. A nossa posição é clara: não publicamos listas
          IPTV Portugal grátis nem ficheiros M3U anónimos; trabalhamos com planos, ativação e suporte. Para contexto
          sobre riscos de listas partilhadas, leia o{" "}
          <Link href="/blog/iptv-legal-portugal" className="text-white underline-offset-4 hover:underline">
            artigo sobre legalidade e listas grátis
          </Link>{" "}
          e os{" "}
          <Link href="/termos" className="text-white underline-offset-4 hover:underline">
            Termos de Serviço
          </Link>
          . Dúvidas práticas:{" "}
          <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
            FAQ
          </Link>
          .
        </p>
      </section>

      {/* 11. FAQ */}
      <section className="mt-16" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-[24px] text-white md:text-[28px]">
          Perguntas frequentes
        </h2>
        <div className="mt-6">
          <FAQ items={pageFaqs} />
        </div>
        <p className="mt-6 text-[14px] text-slate">
          Mais respostas em{" "}
          <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
            perguntas frequentes
          </Link>
          .
        </p>
      </section>

      {/* 12. Continua a explorar */}
      <RelatedContent
        title="Continua a explorar"
        links={[
          {
            href: "/canais",
            label: "Ver os canais disponíveis",
            description: "Catálogo PT e desporto no serviço.",
          },
          {
            href: "/aplicacoes",
            label: "Ver aplicações compatíveis",
            description: "Dispositivos e visão geral de instalação.",
          },
          {
            href: "/precos",
            label: "Consultar os nossos planos",
            description: "Preços e ligações simultâneas.",
          },
          {
            href: "/perguntas-frequentes",
            label: "Consultar as perguntas frequentes",
            description: "Instalação, teste e suporte.",
          },
          {
            href: "/guias-instalacao",
            label: "Guias de instalação",
            description: "Passo a passo por aparelho.",
          },
          {
            href: "/sobre-nos",
            label: "Sobre a PortugalIPTV",
            description: "Quem somos e como apoiamos clientes.",
          },
        ]}
      />

      {/* 13. Closing CTA */}
      <section className="mt-16 border border-line bg-surface px-6 py-10 md:px-10" aria-labelledby="cta-heading">
        <h2 id="cta-heading" className="text-[24px] text-white md:text-[32px] md:tracking-[-0.6px]">
          Pronto para o passo seguinte?
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-slate">
          Já percebeu o essencial sobre IPTV. Explore o catálogo, prepare o dispositivo e escolha o plano com 1, 2 ou 3
          ligações. Pode pedir o teste de 24 horas ao suporte antes de pagar; após a compra, conta com a garantia de 7
          dias.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/precos" className="btn btn-solid">
            Ver planos
          </Link>
          <Link href="/canais" className="btn btn-ghost">
            Ver canais
          </Link>
          <Link href="/aplicacoes" className="btn btn-ghost">
            Conhecer aplicações
          </Link>
        </div>
        <p className="mt-6 text-[13px] text-muted">
          Teste 24 horas sob pedido · garantia 7 dias · suporte 24/7
        </p>
      </section>
    </div>
  );
}
