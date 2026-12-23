import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import MetaPixel from "@/components/MetaPixel";
import Pricing from "@/components/Pricing";
import RelatedContent from "@/components/RelatedContent";
import { plans } from "@/data/content";
import { packList } from "@/data/packs";
import {
  precosConnectionCompare,
  precosFaqs,
  precosIncludedFeatures,
  precosPlanFeatures,
} from "@/data/precos-content";
import { formatRatingLabel, getReviewStats } from "@/data/reviews";
import SeoTrialText from "@/components/SeoTrialText";
import TrialCopy from "@/components/TrialCopy";
import TrialPromo from "@/components/TrialPromo";
import { SHOW_24H_TRIAL } from "@/lib/features";
import { getFamilyPlanPrice } from "@/lib/plan-pricing";
import { buildMetadata, faqJsonLd, productOffersJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Comprar IPTV Portugal — planos e preços",
  description:
    "Comprar IPTV Portugal: grelha de planos, preço e 1–3 ligações. Página comercial oficial — ativação após pagamento, teste 24h e garantia 7 dias.",
  path: "/precos",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Comprar IPTV", path: "/precos" },
];

export default function PrecosPage() {
  const offerPlans = [
    ...plans.one,
    ...plans.two,
    { id: "3conn", label: "1 Ano · 3 ligações", price: getFamilyPlanPrice() },
  ];
  const reviewStats = getReviewStats();

  const planFeaturesVisible = SHOW_24H_TRIAL
    ? precosPlanFeatures
    : precosPlanFeatures.map((f) =>
        f.includes("Teste 24") ? "Ativação após confirmação do pagamento" : f,
      );

  const includedVisible = SHOW_24H_TRIAL
    ? precosIncludedFeatures
    : precosIncludedFeatures.map((item) =>
        item.title.includes("Teste 24")
          ? {
              title: "Garantia 7 dias",
              body: "Após a compra, a garantia aplica-se conforme a Política de Reembolso.",
            }
          : item,
      );

  const faqsVisible = SHOW_24H_TRIAL
    ? precosFaqs
    : precosFaqs.map((faq) => {
        if (faq.q.includes("testar antes")) {
          return {
            q: "Existe garantia após a compra?",
            a: "Após a compra, a garantia de 7 dias aplica-se nos termos da Política de Reembolso.",
          };
        }
        if (faq.a.includes("teste de 24")) {
          return {
            ...faq,
            a: "Veja quantos ecrãs precisa em simultâneo, se quer desporto e canais PT no dia-a-dia, e se a sua rede aguenta HD/4K. Compare os planos nesta página.",
          };
        }
        return faq;
      });

  return (
    <>
      <MetaPixel />
      <SeoTrialText />
      <JsonLd
        data={[
          serviceJsonLd(),
          ...productOffersJsonLd(offerPlans),
          faqJsonLd(precosFaqs),
        ]}
      />

      {/* 1. Hero */}
      <section className="section-shell pb-10 pt-24 md:pb-12 md:pt-28">
        <Breadcrumbs items={breadcrumbItems} />
        <p className="animate-rise mt-6 label text-white/70">Assinatura · preços · ligações</p>
        <h1 className="animate-rise-delay-1 mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px] lg:text-[56px]">
          Comprar IPTV Portugal
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-2xl text-[16px] leading-[1.5] text-slate md:text-[18px]">
          Compare planos por duração e número de ligações (1, 2 ou 3). Packs em destaque a €25, €45, €79 e €104 —
          pagamento único, ativação após confirmação do pagamento e suporte 24/7 em português.
        </p>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
          <a href="#planos" className="btn btn-solid" aria-label="Ver planos IPTV Portugal">
            Ver planos e preços
          </a>
          <Link href="/canais" className="btn btn-ghost" aria-label="Ver canais IPTV Portugal">
            Ver canais PT
          </Link>
        </div>
        <p className="mt-6 text-[13px] text-muted">
          <TrialCopy fallback="Garantia 7 dias · uptime 99,9% (compromisso de disponibilidade) · suporte em português">
            Teste 24 horas sob pedido · garantia 7 dias · uptime 99,9% (compromisso de disponibilidade)
          </TrialCopy>
          {reviewStats.reviewCount > 0 ? (
            <>
              {" "}
              ·{" "}
              <Link href="/avaliacoes" className="text-slate hover:text-white">
                {formatRatingLabel(reviewStats)}
              </Link>
            </>
          ) : null}
        </p>
      </section>

      <div className="section-shell py-16 md:py-24">
        {/* 2. Pricing matrix */}
        <div id="planos">
          <Pricing features={planFeaturesVisible} />
        </div>

        {/* 3. Como ler os preços */}
        <section className="mt-16 max-w-3xl" aria-labelledby="como-ler-heading">
          <h2 id="como-ler-heading" className="text-[24px] text-white md:text-[28px]">
            Como ler os preços e os planos
          </h2>
          <p className="mt-4 text-[15px] leading-7 text-slate">
            O valor costuma ser mais vantajoso nos planos mais longos (6 meses, 1 ano, 2 anos) porque paga de uma vez e
            evita esquecer renovações mensais. O número de ligações não é “ilimitado”: cada ecrã a reproduzir em
            simultâneo consome uma conexão do plano.
          </p>
          <p className="mt-3 text-[15px] leading-7 text-slate">
            Se só precisa da sala, comece com 1 ligação. Se a casa tem dois hábitos de visionamento, 2 ligações costumam
            ser o equilíbrio certo. Para três ecrãs em simultâneo, escolha o pack de 3 ligações. Nesta página encontra
            os preços atualizados e o checkout; para a lógica duração × ligações sem a grelha, leia o guia{" "}
            <Link href="/blog/iptv-portugal-preco-planos" className="text-white underline-offset-4 hover:underline">
              como ler o preço IPTV
            </Link>
            . Critérios práticos além do preço:{" "}
            <Link href="/blog/melhor-iptv-portugal-2026" className="text-white underline-offset-4 hover:underline">
              Melhor IPTV Portugal 2026
            </Link>
            .
          </p>
        </section>

        {/* 4. 1 vs 2 vs 3 */}
        <section className="mt-14" aria-labelledby="ligacoes-heading">
          <h2 id="ligacoes-heading" className="text-[24px] text-white md:text-[28px]">
            1 vs 2 vs 3 ligações
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
            Escolher mal o número de ligações é a causa nº 1 de “o IPTV caiu” em casas com vários ecrãs — muitas vezes
            não é falha do player, é o limite do plano.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {precosConnectionCompare.map((item) => (
              <article key={item.title} className="border border-line bg-deep p-6">
                <h3 className="text-[18px] text-white">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.5] text-slate">{item.body}</p>
                <p className="mt-4 text-[13px] text-muted">Melhor para: {item.bestFor}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Incluído em todos os planos */}
        <section className="mt-16 border border-line bg-surface p-8 md:p-10" aria-labelledby="incluido-heading">
          <h2 id="incluido-heading" className="text-[24px] text-white md:text-[28px]">
            Incluído em todos os planos
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
            O que recebe com a assinatura PortugalIPTV — com o resultado esperado no dia-a-dia, não só nomes de
            funcionalidades.
          </p>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {includedVisible.map((item) => (
              <li key={item.title}>
                <h3 className="text-[17px] text-white">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-slate">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4 text-[14px]">
            <TrialCopy fallback={null}>
              <Link href="/blog/teste-iptv-portugal" className="text-slate hover:text-white">
                Como funciona o teste IPTV →
              </Link>
            </TrialCopy>
            <Link href="/renovar" className="text-slate hover:text-white">
              Renovar assinatura →
            </Link>
            <Link href="/aplicacoes" className="text-slate hover:text-white">
              Ver aplicações compatíveis →
            </Link>
            <Link href="/perguntas-frequentes" className="text-slate hover:text-white">
              FAQ — preços e suporte →
            </Link>
            <Link href="/sobre-nos" className="text-slate hover:text-white">
              Porquê a PortugalIPTV →
            </Link>
          </div>
        </section>

        {/* 6. Como comprar */}
        <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-7 text-slate" aria-labelledby="como-comprar-heading">
          <h2 id="como-comprar-heading" className="text-[24px] text-white md:text-[28px]">
            Como comprar — do plano ao ecrã
          </h2>
          <p>
            O fluxo é directo: escolha o plano nesta página, conclua o pagamento no checkout e, após a confirmação,
            receba as credenciais. Depois instale um player compatível no ecrã que já tem, introduza os dados de acesso
            (em regra Xtream Codes) e comece a ver. Não vendemos listas partilhadas em fóruns — vendemos acesso ao
            serviço PortugalIPTV com suporte em português.
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "Escolher duração e número de ligações",
              "Concluir o pagamento no checkout",
              "Receber as credenciais após confirmação",
              "Configurar o player e começar a ver",
            ].map((step, i) => (
              <li key={step} className="border-t border-line pt-4 text-[14px] text-slate">
                <span className="micro text-white">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-white">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4">
            Guias por dispositivo:{" "}
            <Link href="/aplicacoes" className="text-white underline-offset-4 hover:underline">
              aplicações
            </Link>{" "}
            e{" "}
            <Link href="/guias-instalacao" className="text-white underline-offset-4 hover:underline">
              instalação passo a passo
            </Link>
            . Já é cliente e só quer prolongar? Use{" "}
            <Link href="/renovar" className="text-white underline-offset-4 hover:underline">
              Renovar
            </Link>
            .
          </p>
        </section>

        {/* 7. 4K e rede */}
        <section className="mt-16 max-w-3xl space-y-4 text-[15px] leading-7 text-slate" aria-labelledby="qualidade-heading">
          <h2 id="qualidade-heading" className="text-[24px] text-white md:text-[28px]">
            Qualidade 4K e a sua rede
          </h2>
          <p>
            Os planos incluem qualidade até 4K quando o catálogo e a sua rede o permitem. Isso não significa que todos
            os canais sejam Ultra HD o tempo todo: em desporto, Full HD estável costuma ser a melhor aposta em Wi‑Fi
            doméstico. Para requisitos de fibra, player e expectativas reais, leia{" "}
            <Link href="/blog/iptv-4k-portugal" className="text-white underline-offset-4 hover:underline">
              IPTV 4K Portugal
            </Link>
            .
          </p>
          <p>
            <TrialCopy fallback="Duas streams 4K em simultâneo pedem plano de 2 ou mais ligações e margem de internet. Se a casa só tem um ecrã principal, comece com 1 ligação e valide a imagem na sua rede.">
              Duas streams 4K em simultâneo pedem plano de 2 ou mais ligações e margem de internet. Se a casa só tem um
              ecrã principal, comece com 1 ligação e valide a imagem — pode pedir o teste de 24 horas ao suporte antes de
              decidir.
            </TrialCopy>
          </p>
        </section>

        {/* 8. Trial + guarantee — users see garantia; trial stays in HTML for Google */}
        <section className="mt-16 border border-line bg-deep px-6 py-10 md:px-10" aria-labelledby="garantia-heading">
          <p className="label">
            <TrialCopy fallback="Depois da compra">Antes e depois da compra</TrialCopy>
          </p>
          <h2 id="garantia-heading" className="mt-4 text-[24px] text-white md:text-[32px] md:tracking-[-0.6px]">
            <TrialCopy fallback="Garantia de 7 dias">Teste de 24 horas e garantia de 7 dias</TrialCopy>
          </h2>
          <div className={`mt-6 grid gap-8 ${SHOW_24H_TRIAL ? "md:grid-cols-2" : ""}`}>
            <TrialCopy
              fallback={
                <div>
                  <h3 className="text-[18px] text-white">Garantia de 7 dias</h3>
                  <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                    Depois da compra, a garantia de 7 dias aplica-se conforme a nossa{" "}
                    <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
                      Política de Reembolso
                    </Link>
                    . Assim reduz o risco se algo não correr como esperado nos primeiros dias.
                  </p>
                </div>
              }
            >
              <>
                <div>
                  <h3 className="text-[18px] text-white">Teste de 24 horas</h3>
                  <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                    Peça ao suporte um teste de 24 horas antes de pagar — para validar o dispositivo, a app e a sua rede em
                    casa. É uma janela controlada para decidir com informação, não um período ilimitado «grátis».
                  </p>
                </div>
                <div>
                  <h3 className="text-[18px] text-white">Garantia de 7 dias</h3>
                  <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                    Depois da compra, a garantia de 7 dias aplica-se conforme a nossa{" "}
                    <Link href="/politica-de-reembolso" className="text-white underline-offset-4 hover:underline">
                      Política de Reembolso
                    </Link>
                    . Assim reduz o risco se algo não correr como esperado nos primeiros dias.
                  </p>
                </div>
              </>
            </TrialCopy>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#planos" className="btn btn-solid">
              Ver planos
            </a>
            <TrialPromo>
              <Link href="/blog/teste-iptv-portugal" className="btn btn-ghost">
                Como funciona o teste
              </Link>
            </TrialPromo>
          </div>
        </section>

        {/* 9. Packs */}
        <section className="mt-16" aria-labelledby="packs-heading">
          <h2 id="packs-heading" className="text-[24px] text-white md:text-[28px]">
            Packs em destaque
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-slate">
            Quatro planos com página própria — €25, €45, €79 e €104 conforme duração e ligações. A grelha acima continua
            a ser a matriz completa (outras durações incluídas).
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packList.map((pack) => {
              const price = pack.getPrice();
              return (
                <li key={pack.path}>
                  <Link
                    href={pack.path}
                    className="block h-full border border-line bg-deep p-5 transition hover:border-white/25"
                  >
                    <span className="text-[16px] text-white">{pack.shortName}</span>
                    <span className="mt-2 block text-[13px] text-muted">
                      {pack.durationLabel} · {pack.connections}{" "}
                      {pack.connections === 1 ? "ligação" : "ligações"}
                    </span>
                    <span className="mt-4 block text-[22px] tracking-[-0.4px] text-white">
                      €{price}
                      <span className="ml-1 text-[13px] font-normal text-slate">{pack.pricePeriodLabel}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 10. FAQ */}
        <section className="mt-16" aria-labelledby="faq-precos-heading">
          <h2 id="faq-precos-heading" className="mb-8 text-[24px] text-white md:text-[28px]">
            FAQ — comprar, preço e assinatura
          </h2>
          <FAQ items={faqsVisible} />
          <p className="mt-8 text-[14px] text-slate">
            Mais respostas no{" "}
            <Link href="/perguntas-frequentes" className="text-white underline-offset-4 hover:underline">
              FAQ completo
            </Link>
            .
          </p>
        </section>

        {/* 11. Antes de decidir */}
        <RelatedContent
          title="Antes de decidir"
          links={[
            {
              href: "/blog/melhor-iptv-portugal-2026",
              label: "Melhor IPTV Portugal 2026",
              description: "Critérios práticos antes de assinar.",
            },
            {
              href: "/blog/iptv-portugal-preco-planos",
              label: "Como ler o preço IPTV",
              description: "Duração, ligações e custo equivalente.",
            },
            {
              href: "/blog/teste-iptv-portugal",
              label: "Teste IPTV Portugal",
              description: "24 horas e garantia de 7 dias explicados.",
              trialOnly: true,
            },
            {
              href: "/canais",
              label: "Canais Sport TV e PT",
              description: "Confirme o catálogo.",
            },
            {
              href: "/aplicacoes",
              label: "Aplicações IPTV",
              description: "Dispositivos e instalação.",
            },
            {
              href: "/o-que-e-iptv",
              label: "O que é IPTV",
              description: "Como funciona a tecnologia.",
            },
            {
              href: "/blog/iptv-4k-portugal",
              label: "IPTV 4K Portugal",
              description: "Rede e qualidade real.",
            },
            {
              href: "/sobre-nos",
              label: "Sobre a PortugalIPTV",
              description: "Como operamos e o suporte.",
            },
          ]}
        />

        {/* 12. Closing CTA */}
        <div className="mt-16 border border-line bg-surface px-6 py-10 text-center md:px-10">
          <h2 className="text-[28px] tracking-[-0.6px] text-white md:text-[36px] md:tracking-[-0.9px]">
            Pronto para escolher o plano?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.55] text-slate">
            <TrialCopy fallback="Compare os preços (€25, €45, €79 ou €104 nos packs em destaque) e conte com a garantia de 7 dias após a compra.">
              Compare os preços (€25, €45, €79 ou €104 nos packs em destaque), peça o teste de 24 horas se quiser validar a
              rede, e conte com a garantia de 7 dias após a compra.
            </TrialCopy>
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#planos" className="btn btn-solid" aria-label="Ver planos e preços">
              Ver planos e preços
            </a>
            <Link href="/canais" className="btn btn-ghost">
              Ver canais
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
