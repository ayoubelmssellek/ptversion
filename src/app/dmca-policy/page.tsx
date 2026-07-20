import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/content";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política DMCA — PortugalIPTV",
  description:
    "Política DMCA da PortugalIPTV. Como reportar infrações de direitos de autor e o processo de análise de notificações.",
};

export default function DmcaPage() {
  return (
    <div className="section-shell py-12 md:py-20">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Política DMCA", path: "/dmca-policy" },
        ]}
      />

      <header className="mt-8 max-w-3xl border-b border-line pb-10">
        <p className="label">Legal</p>
        <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">Política DMCA</h1>
        <p className="mt-2 text-[18px] text-slate">{site.name}</p>
        <p className="mt-6 text-[15px] leading-[1.6] text-slate">
          A {site.name} respeita a propriedade intelectual e responde a notificações válidas de alegada infração de
          direitos de autor relacionadas com conteúdos do website{" "}
          <a href={siteConfig.url} className="text-white underline-offset-4 hover:underline">
            {siteConfig.url}
          </a>
          .
        </p>
      </header>

      <article className="mt-12 max-w-3xl space-y-10">
        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Reportar uma infração</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Se acredita que material neste website (texto ou imagens) viola os seus direitos, envie uma notificação
            para{" "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
              {site.email}
            </a>{" "}
            com a identificação da obra, o URL em causa, os seus dados de contacto e uma declaração de boa fé.
          </p>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Processo de análise</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            As notificações completas são analisadas e tratadas com prioridade — tipicamente no prazo de 24 a 48 horas.
          </p>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Declarações falsas</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            A deturpação consciente de uma infração pode gerar responsabilidade legal, incluindo honorários de
            advogados, nos termos da legislação aplicável.
          </p>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Contacto</h2>
          <ul className="mt-4 space-y-2 text-[15px] leading-[1.6] text-slate">
            <li>
              <strong className="text-white">{site.name}</strong>
            </li>
            <li>
              Website:{" "}
              <a href={siteConfig.url} className="text-white underline-offset-4 hover:underline">
                {siteConfig.url}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </section>
      </article>
    </div>
  );
}
