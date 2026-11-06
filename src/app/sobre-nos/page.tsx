import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { site } from "@/data/content";
import TrialCopy from "@/components/TrialCopy";
import TrialPromo from "@/components/TrialPromo";
import { SHOW_24H_TRIAL } from "@/lib/features";
import { aboutPageJsonLd, buildMetadata } from "@/lib/seo";
import { buildContactWhatsAppUrl, getWhatsAppIntl } from "@/lib/whatsapp";

const pageDescription =
  "Sobre a PortugalIPTV: quem somos, o que oferecemos e como apoiamos clientes em Portugal — suporte 24/7, catálogo amplo, teste de 24 horas e garantia de 7 dias.";

export const metadata: Metadata = buildMetadata({
  title: "PortugalIPTV — sobre o serviço IPTV Portugal",
  description: pageDescription,
  path: "/sobre-nos",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Sobre nós", path: "/sobre-nos" },
];

function supportWhatsAppHref(): string {
  const message = [
    "Olá PortugalIPTV,",
    "",
    "Gostaria de esclarecer uma dúvida sobre o serviço / pedir o teste de 24 horas.",
  ].join("\n");
  return `https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(message)}`;
}

export default function SobreNosPage() {
  const wa = supportWhatsAppHref();

  return (
    <div className="section-shell py-16 md:py-24">
      <JsonLd
        data={[
          aboutPageJsonLd({
            name: "Sobre a PortugalIPTV",
            description: pageDescription,
            path: "/sobre-nos",
          }),
        ]}
      />
      <Breadcrumbs items={breadcrumbItems} />

      <p className="label">Sobre a PortugalIPTV</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Quem somos — PortugalIPTV
      </h1>
      <p className="mt-4 max-w-3xl text-[16px] leading-[1.55] text-slate">
        A {site.name} é um serviço IPTV pago, pensado para quem em Portugal quer canais em direto, desporto e VOD no
        dispositivo que já tem — com planos públicos, instalação guiada e apoio em português quando algo falha.
      </p>
      <p className="mt-4 max-w-3xl text-[16px] leading-[1.55] text-slate">
        Esta página explica como operamos, o que está incluído, que tipo de suporte pode esperar e como reduzir o risco
        antes de assinar. Não pedimos confiança às cegas: mostramos o modelo de serviço e apontamos para catálogo,
        preços e tutoriais reais no site.
      </p>

      {/* Abordagem */}
      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
        <h2 className="text-[24px] text-white">A nossa abordagem</h2>
        <p>
          Muita gente procura IPTV depois de se frustrar com pacotes rígidos, fidelizações ou com “listas” partilhadas
          que mudam de endereço de semana para semana. A nossa posição é simples: vender acesso a um serviço com
          ativação clara, número de ligações definido e alguém que responda em português quando o login ou a rede
          falham.
        </p>
        <p>
          Preferimos explicar o que está incluído — e o que depende da sua internet ou do dispositivo — a prometer
          milagres. Os planos estão em{" "}
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Preços
          </Link>
          ; o catálogo e o desporto, em{" "}
          <Link href="/canais" className="text-white underline-offset-4 hover:underline">
            Canais
          </Link>
          ; a instalação, em{" "}
          <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
            Aplicações
          </Link>{" "}
          e nos{" "}
          <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
            guias por dispositivo
          </Link>
          .
        </p>
        <p>
          Sobre o nome: “PortugalIPTV” e o domínio portugaliptvpro.shop identificam este serviço. A palavra “Pro” no
          domínio não significa afiliação a outras marcas IPTV que possa encontrar noutras pesquisas — confirme sempre
          o website e o email de suporte ({site.email}) antes de pagar.
        </p>
      </section>

      {/* Números */}
      <section className="mt-14" aria-labelledby="sobre-numeros-heading">
        <h2 id="sobre-numeros-heading" className="text-[24px] text-white">
          PortugalIPTV em números
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-[1.55] text-slate">
          Valores do serviço que pode cruzar com a grelha de planos e com o catálogo. A disponibilidade de cada canal
          ou título no dia a dia depende do plano ativo e das atualizações do catálogo.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "+45.000", d: "Canais em direto" },
            { t: "+200.000", d: "Filmes em VOD" },
            { t: "+40.000", d: "Séries em VOD" },
            { t: "99,9%", d: "Disponibilidade" },
            { t: "24/7", d: "Suporte" },
            { t: "1 · 2 · 3", d: "Ligações por plano" },
          ].map((item) => (
            <li key={item.d} className="border border-line bg-deep px-5 py-6">
              <p className="text-[28px] tracking-[-0.6px] text-white">{item.t}</p>
              <p className="mt-2 text-[14px] text-slate">{item.d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-[14px] text-slate">
          Nos packs principais:{" "}
          <Link href="/pack-trimestral" className="text-white underline-offset-4 hover:underline">
            Trimestral €25
          </Link>
          ,{" "}
          <Link href="/pack-basico" className="text-white underline-offset-4 hover:underline">
            Básico €45
          </Link>
          ,{" "}
          <Link href="/pack-premium" className="text-white underline-offset-4 hover:underline">
            Premium €79
          </Link>{" "}
          e{" "}
          <Link href="/pack-familia" className="text-white underline-offset-4 hover:underline">
            Família €104
          </Link>
          . Compare a matriz completa em{" "}
          <Link href="/precos" className="text-white underline-offset-4 hover:underline">
            Preços
          </Link>
          .
        </p>
      </section>

      {/* O que oferecemos */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
        <h2 className="text-[24px] text-white">O que oferecemos</h2>
        <p>
          O serviço junta televisão em direto e biblioteca sob pedido num único acesso, com login no player (em regra
          Xtream Codes) após a ativação do plano.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Canais em direto (+45.000)</strong> — incluindo foco em conteúdos
            portugueses e desporto, conforme o catálogo ativo da sua conta.
          </li>
          <li>
            <strong className="text-white">VOD</strong> — +200.000 filmes e +40.000 séries, para ver quando quiser,
            além do direto.
          </li>
          <li>
            <strong className="text-white">Qualidade</strong> — streams em HD / FHD e até 4K quando a fonte, o
            dispositivo e a sua ligação à Internet o permitem.
          </li>
          <li>
            <strong className="text-white">EPG e Catch-up</strong> — guia de programação e recuperação de programas
            quando fazem parte do serviço e do player.
          </li>
          <li>
            <strong className="text-white">Dispositivos</strong> — Smart TV, Android, Fire Stick, iOS, MAG e PC, com
            tutoriais dedicados.
          </li>
          <li>
            <strong className="text-white">Ligações</strong> — planos com 1, 2 ou 3 streams em simultâneo, para adaptar
            à casa sem fingir “ilimitado”.
          </li>
        </ul>
        <p>
          Quer perceber a tecnologia em geral? Leia{" "}
          <Link href="/o-que-e-iptv" className="text-white underline-offset-4 hover:underline">
            o que é IPTV
          </Link>
          . Quer ver exemplos de canais e desporto? Abra{" "}
          <Link href="/canais" className="text-white underline-offset-4 hover:underline">
            Canais IPTV Portugal
          </Link>
          .
        </p>
      </section>

      {/* Porquê escolher */}
      <section className="mt-16 max-w-3xl space-y-6 text-[15px] leading-[1.6] text-slate">
        <h2 className="text-[24px] text-white">Porquê escolher a PortugalIPTV</h2>
        <div>
          <h3 className="text-[18px] text-white">Foco em hábitos portugueses</h3>
          <p className="mt-2">
            Priorizamos o dia-a-dia em Portugal: notícias, entretenimento e desporto (incluindo Sport TV e competições
            relevantes quando fazem parte do catálogo). O serviço serve quem quer um ecrã principal em casa — e também
            quem precisa de um telemóvel ou tablet como segundo ecrã, dentro do limite de ligações do plano.
          </p>
        </div>
        <div>
          <h3 className="text-[18px] text-white">Instalação guiada, não “desenrasque sozinho”</h3>
          <p className="mt-2">
            Depois do pagamento, recebe credenciais e segue o guia do seu aparelho. A maioria dos problemas surge no
            primeiro login (URL, palavra-passe, tipo de conta no player) — é aí que o suporte e os tutoriais fazem a
            diferença. Comece pelo hub de{" "}
            <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
              aplicações
            </Link>{" "}
            ou pelo{" "}
            <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
              índice de instalação
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-[18px] text-white">Ligações honestas</h3>
          <p className="mt-2">
            Um ecrã a reproduzir conta como uma ligação. Se a sala e o quarto passam o jogo ao mesmo tempo, precisa de
            duas ligações — não de marketing de “ecrãs ilimitados”. Os packs e a grelha em Preços tornam essa escolha
            explícita.
          </p>
        </div>
        <div>
          <h3 className="text-[18px] text-white">Continuidade em noites de jogo</h3>
          <p className="mt-2">
            Procuramos uma experiência estável para uso diário e picos de audiência (uptime de 99,9%). Mesmo assim, a
            qualidade no seu sofá depende também do Wi‑Fi, do router e do bitrate do canal. Em{" "}
            <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
              perguntas frequentes
            </Link>{" "}
            e no blog encontrará checklists quando o ecrã trava.
          </p>
        </div>
        <div>
          <h3 className="text-[18px] text-white">Pessoas reais no suporte</h3>
          <p className="mt-2">
            Fala connosco por WhatsApp (a partir do website) e por email — não por um chatbot genérico que não conhece
            o seu plano. Detalhe do que pode esperar na secção seguinte.
          </p>
        </div>
      </section>

      {/* Suporte */}
      <section className="mt-16 max-w-3xl border border-line bg-surface p-6 md:p-8">
        <h2 className="text-[24px] text-white">Suporte real em português</h2>
        <p className="mt-3 text-[15px] leading-[1.55] text-slate">
          Suporte 24/7 para pedidos urgentes de login e ativação. Em picos (noites de jogo, fins de semana), pedidos
          mais complexos podem demorar mais — mas o canal existe e responde em português de Portugal.
        </p>
        <ul className="mt-6 space-y-3 text-[14px] text-slate">
          <li>
            <span className="text-white">Canais:</span> WhatsApp (botão / ligação no site) e email{" "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
              {site.email}
            </a>
          </li>
          <li>
            <span className="text-white">Primeira resposta típica:</span> minutos a poucas horas no WhatsApp; email no
            mesmo dia útil na maioria dos casos
          </li>
          <li>
            <span className="text-white">Ajudamos com:</span> credenciais, escolha de player (por exemplo IPTV Smarters),
            renovação, número de ligações e erros frequentes de configuração
          </li>
          <li>
            <span className="text-white">Não fazemos:</span> envio de listas M3U grátis anónimas nem suporte a
            playlists de terceiros encontradas em fóruns
          </li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Falar no WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="btn btn-ghost">
            Enviar email
          </a>
        </div>
      </section>

      {/* Para quem */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
        <h2 className="text-[24px] text-white">Para quem é o serviço</h2>
        <p>Encaixa especialmente se se reconhecer nalgum destes perfis:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Um ecrã principal</strong> — Smart TV ou Fire Stick na sala, plano de 1
            ligação (por exemplo Pack Básico ou Trimestral).
          </li>
          <li>
            <strong className="text-white">Casa com vários ecrãs</strong> — sala + quarto ou tablet em simultâneo: 2
            ligações (Premium) ou 3 (Família).
          </li>
          <li>
            <strong className="text-white">Desporto</strong> — quem quer organizar favoritos Sport TV / Liga e precisa
            de rede e ligações à altura na noite do jogo.
          </li>
          <li>
            <strong className="text-white">Dia-a-dia e VOD</strong> — notícias e entretenimento PT durante a semana;
            filmes e séries quando o direto não chega.
          </li>
          <li>
            <strong className="text-white">Quem quer validar antes de pagar o ano</strong> — começa pelo teste de 24
            horas e, se fizer sentido, pelo compromisso mais curto antes do anual.
          </li>
        </ul>
      </section>

      {/* Teste e garantia */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
        <h2 className="text-[24px] text-white">Teste, garantia e confiança</h2>
        <p>
          Pode pedir um <strong className="text-white">teste de 24 horas</strong> ao suporte antes de pagar, para
          validar a Smart TV, o Fire Stick ou o telemóvel na sua rede. Não é IPTV grátis permanente: serve para reduzir
          risco.
        </p>
        <p>
          Depois da compra, aplica-se a <strong className="text-white">garantia de satisfação de 7 dias</strong> nos
          termos da{" "}
          <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
            Política de Reembolso
          </Link>
          . Leia também os{" "}
          <Link href="/termos" className="text-white underline-offset-4 hover:underline">
            Termos de Serviço
          </Link>{" "}
          e a{" "}
          <Link href="/politica-de-privacidade" className="text-white underline-offset-4 hover:underline">
            Política de Privacidade
          </Link>
          .
        </p>
        <p>
          Mais detalhe sobre o fluxo do teste:{" "}
          <Link href="/blog/teste-iptv-portugal" className="text-white underline-offset-4 hover:underline">
            Teste IPTV Portugal
          </Link>
          . Sobre listas grátis e riscos:{" "}
          <Link href="/blog/iptv-legal-portugal" className="text-white underline-offset-4 hover:underline">
            Lista IPTV Portugal grátis — riscos e legalidade
          </Link>
          .
        </p>
      </section>

      {/* Compromissos — about-native prose, not home card dump */}
      <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-[1.6] text-slate">
        <h2 className="text-[24px] text-white">Compromissos de serviço</h2>
        <p>
          Não publicamos avaliações inventadas nem nomes de clientes fictícios. Em vez disso, estes são os
          compromissos com que pode contar na operação:
        </p>
        <ul className="list-disc space-y-3 pl-5">
          <li>
            <strong className="text-white">Ativação após pagamento</strong> — enviamos os dados de acesso e ajudamos se
            o primeiro login falhar.
          </li>
          <li>
            <strong className="text-white">Preços e ligações visíveis</strong> — packs a partir de €25 (trimestral),
            €45 (básico), €79 (premium) e €104 (família), com 1, 2 ou 3 ligações conforme o plano.
          </li>
          <li>
            <strong className="text-white">Suporte 24/7</strong> — email e WhatsApp para instalação, renovação e
            problemas de configuração.
          </li>
          <li>
            <strong className="text-white">Transparência do teste e da garantia</strong> — 24 horas sob pedido; 7 dias
            de garantia nos termos publicados.
          </li>
          <li>
            <strong className="text-white">Catálogo amplo</strong> — direto e VOD nas dimensões acima, com qualidade até
            4K quando a cadeia completa (fonte, rede, dispositivo) o permite.
          </li>
        </ul>
      </section>

      {/* Contacto */}
      <section className="mt-16 max-w-3xl border border-line bg-deep p-6 md:p-8">
        <h2 className="text-[24px] text-white">Contacto</h2>
        <ul className="mt-4 space-y-3 text-[14px] text-slate">
          <li>
            Email:{" "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
              {site.email}
            </a>
          </li>
          <li>
            WhatsApp:{" "}
            <a href={wa} target="_blank" rel="noopener noreferrer" className="text-white underline-offset-4 hover:underline">
              enviar mensagem pelo site
            </a>{" "}
            (o número não é publicado em texto no website)
          </li>
          <li>
            Website:{" "}
            <Link href="/" className="text-white underline-offset-4 hover:underline">
              Página inicial
            </Link>
          </li>
        </ul>
      </section>

      {/* Continuar */}
      <RelatedContent
        title="Continuar no site"
        links={[
          {
            href: "/precos",
            label: "Planos e preços",
            description: "Grelha completa e packs com 1, 2 ou 3 ligações.",
          },
          {
            href: "/canais",
            label: "Canais e desporto",
            description: "Catálogo PT, Sport TV e categorias.",
          },
          {
            href: "/aplicacoes",
            label: "Aplicações e dispositivos",
            description: "Players e visão geral de instalação.",
          },
          {
            href: "/perguntas-frequentes",
            label: "Perguntas frequentes",
            description: "Instalação, pagamento, teste e suporte.",
          },
          {
            href: "/o-que-e-iptv",
            label: "O que é IPTV",
            description: "Como funciona a tecnologia e os requisitos.",
          },
          {
            href: "/renovar",
            label: "Renovar assinatura",
            description: "Já é cliente? Prolongue o acesso.",
          },
        ]}
      />

      {/* CTA final */}
      <section className="mt-16 border border-line bg-surface p-8 md:p-10">
        <h2 className="text-[24px] text-white">Pronto para dar o próximo passo?</h2>
        <p className="mt-3 max-w-2xl text-[15px] text-slate">
          <TrialCopy fallback="Compare os planos e fale com o suporte se precisar de ajuda com o dispositivo ou a instalação.">
            Compare os planos ou peça o teste de 24 horas ao suporte para validar a sua rede e o dispositivo principal.
          </TrialCopy>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/precos" className="btn btn-solid">
            Ver planos
          </Link>
          <TrialPromo>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Pedir teste de 24 horas
            </a>
          </TrialPromo>
          {!SHOW_24H_TRIAL ? (
            <a
              href={buildContactWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Falar no WhatsApp
            </a>
          ) : null}
          <Link href="/canais" className="btn btn-ghost">
            Ver canais
          </Link>
        </div>
      </section>
    </div>
  );
}
