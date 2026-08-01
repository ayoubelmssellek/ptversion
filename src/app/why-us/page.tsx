import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedContent from "@/components/RelatedContent";
import { site, trustCommitments, whyCards } from "@/data/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "PortugalIPTV — sobre o serviço IPTV Portugal",
  description:
    "Sobre a PortugalIPTV: IPTV em Portugal com suporte 24/7, garantia 7 dias e foco em canais PT. Review honesto do serviço.",
  path: "/why-us",
});

export default function WhyUsPage() {
  return (
    <div className="section-shell py-16 md:py-24">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Sobre nós", path: "/why-us" },
        ]}
      />
      <p className="label">Sobre a PortugalIPTV</p>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        PortugalIPTV — review e porquê confiar
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.5] text-slate">
        Se chegou aqui à procura de um IPTV Portugal review — quem somos, como operamos e em que pode confiar — esta
        página explica a nossa operação sem avaliações inventadas nem promessas de listas milagrosas. A {site.name}{" "}
        foca-se em ativação clara, catálogo útil (canais PT, desporto, VOD) e suporte quando o ecrã falha. Para a
        pesquisa “melhor IPTV Portugal”, o artigo principal é o do blog; aqui não competimos por esse ranking.
      </p>

      <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-[1.55] text-slate">
        <h2 className="text-[22px] text-white">A nossa abordagem</h2>
        <p>
          Não vendemos “milagres de listas infinitas”. Explicamos o que está incluído, ajudamos na instalação e mantemos
          canais de contacto reais ({site.email} e WhatsApp a partir do site). Preferimos transparência de planos e
          política de teste/reembolso a slogans vazios.
        </p>
        <p>
          Nota sobre o nome: “PortugalIPTV” e o domínio portugaliptvpro.shop identificam este serviço. “Pro” no domínio
          não significa afiliação a outras marcas IPTV “Pro” que possa encontrar noutras pesquisas — confirme sempre o
          website e o email de suporte antes de pagar.
        </p>
      </section>

      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.55] text-slate">
        <h2 className="text-[22px] text-white">O que nos diferencia</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Foco Portugal:</strong> canais e hábitos PT (notícias, novelas, Liga /
            Sport TV) como prioridade de produto, não como nota de rodapé.
          </li>
          <li>
            <strong className="text-white">Instalação guiada:</strong> tutoriais por dispositivo e ajuda no primeiro
            login Xtream — a maioria dos abandonos acontece aqui, não no checkout.
          </li>
          <li>
            <strong className="text-white">Ligações honestas:</strong> planos de 1, 2 ou 3 ecrãs em simultâneo, sem
            fingir “ilimitado”.
          </li>
          <li>
            <strong className="text-white">Suporte contínuo:</strong> email e WhatsApp para ativação, buffering e
            renovação — ver SLA abaixo.
          </li>
        </ul>
      </section>

      <section className="mt-14 max-w-3xl border border-line bg-surface p-6 md:p-8">
        <h2 className="text-[22px] text-white">Suporte — o que pode esperar (SLA)</h2>
        <ul className="mt-4 space-y-3 text-[14px] text-slate">
          <li>
            <span className="text-white">Canais:</span> WhatsApp (botão no site) e email {site.email}
          </li>
          <li>
            <span className="text-white">Horário:</span> suporte 24/7 para pedidos urgentes de login e ativação; pedidos
            complexos podem levar até algumas horas em picos (noites de jogo / fins de semana)
          </li>
          <li>
            <span className="text-white">Primeira resposta típica:</span> minutos a poucas horas em WhatsApp; email no
            mesmo dia útil na maioria dos casos
          </li>
          <li>
            <span className="text-white">Idioma:</span> português (PT)
          </li>
          <li>
            <span className="text-white">O que ajudamos:</span> credenciais, players (Smarters e similares), renovação,
            escolha de ligações — não “listas grátis” de terceiros
          </li>
        </ul>
      </section>

      <section className="mt-14 max-w-3xl space-y-4 text-[15px] leading-[1.55] text-slate">
        <h2 className="text-[22px] text-white">Teste, garantia e reembolso</h2>
        <p>
          Pode pedir um <strong className="text-white">teste de 24 horas</strong> ao suporte antes de pagar, para
          validar Smart TV, Fire Stick ou telemóvel. Após a compra, aplica-se a{" "}
          <strong className="text-white">garantia de satisfação de 7 dias</strong> nos termos da{" "}
          <Link href="/refund-policy" className="text-white underline-offset-4 hover:underline">
            Política de Reembolso
          </Link>
          . Não oferecemos IPTV grátis permanente — o teste existe para reduzir risco, não para substituir um plano.
        </p>
        <p>
          Detalhe completo do fluxo de teste:{" "}
          <Link href="/blog/teste-iptv-portugal" className="text-white underline-offset-4 hover:underline">
            Teste IPTV Portugal
          </Link>
          . Questões sobre legalidade da tecnologia vs. listas piratas:{" "}
          <Link href="/blog/iptv-legal-portugal" className="text-white underline-offset-4 hover:underline">
            Lista IPTV Portugal grátis — riscos e legalidade
          </Link>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-[22px] text-white">Compromissos de serviço</h2>
        <p className="mt-2 max-w-2xl text-[14px] text-slate">
          Compromissos operacionais — não reviews falsos de clientes com nomes inventados.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {trustCommitments.map((item) => (
            <article key={item.title} className="border border-line bg-deep p-6">
              <h3 className="text-[18px] text-white">{item.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.45] text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-[22px] text-white">Porquê nos escolhem</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {whyCards.map((card) => (
            <article key={card.title} className="border border-line bg-deep p-6">
              <h3 className="text-[18px] text-white">{card.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.45] text-slate">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 max-w-3xl border border-line bg-surface p-6 md:p-8">
        <h2 className="text-[22px] text-white">Contacto e transparência</h2>
        <ul className="mt-4 space-y-2 text-[14px] text-slate">
          <li>
            Email:{" "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
              {site.email}
            </a>
          </li>
          <li>
            Website:{" "}
            <Link href="/" className="text-white underline-offset-4 hover:underline">
              Página inicial
            </Link>
          </li>
          <li>
            Condições:{" "}
            <Link href="/terms" className="text-white underline-offset-4 hover:underline">
              Termos de Serviço
            </Link>
            {" · "}
            <Link href="/privacy-policy" className="text-white underline-offset-4 hover:underline">
              Privacidade
            </Link>
            {" · "}
            <Link href="/refund-policy" className="text-white underline-offset-4 hover:underline">
              Reembolsos
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver planos">
          Ver planos
        </Link>
        <Link href="/channels" className="btn btn-ghost">
          Ver canais
        </Link>
        <Link href="/blog/melhor-iptv-portugal-2026" className="btn btn-ghost">
          Artigo: melhor IPTV 2026
        </Link>
        <Link href="/blog/how-to-choose-streaming-subscription-2026" className="btn btn-ghost">
          Checklist antes de assinar
        </Link>
      </div>
      <RelatedContent
        title="Continue a explorar"
        links={[
          {
            href: "/subscriptions",
            label: "Comprar IPTV Portugal",
            description: "Planos, preço e ligações.",
          },
            {
              href: "/blog/iptv-legal-portugal",
              label: "Lista IPTV Portugal grátis — riscos e legalidade",
              description: "Contexto claro, sem listas piratas.",
            },
            {
              href: "/blog/melhor-iptv-portugal-2026",
              label: "Melhor IPTV Portugal 2026",
              description: "Artigo principal dessa pesquisa.",
            },
            {
              href: "/blog/how-to-choose-streaming-subscription-2026",
              label: "Checklist antes de assinar",
              description: "Verificação rápida — não ranking.",
            },
            {
              href: "/channels",
              label: "Catálogo de canais",
              description: "Canais PT e desporto.",
            },
            {
              href: "/renew",
              label: "Renovar assinatura",
              description: "Já é cliente? Prolongue o acesso.",
            },
          ]}
        />
    </div>
  );
}
