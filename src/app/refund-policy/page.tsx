import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/content";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de Reembolso — PortugalIPTV",
  description:
    "Política de Reembolso da PortugalIPTV. Condições, elegibilidade e procedimento para solicitar reembolso do serviço IPTV Portugal.",
};

export default function RefundPolicyPage() {
  return (
    <div className="section-shell py-12 md:py-20">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Política de Reembolso", path: "/refund-policy" },
        ]}
      />

      <header className="mt-8 max-w-3xl border-b border-line pb-10">
        <p className="label">Legal</p>
        <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">Política de Reembolso</h1>
        <p className="mt-6 text-[15px] leading-[1.6] text-slate">
          A {site.name} oferece um período de teste gratuito de 24 horas para que possa avaliar o nosso serviço antes
          de efetuar qualquer pagamento. Recomendamos vivamente que utilize este período para verificar a
          compatibilidade com os seus dispositivos.
        </p>
      </header>

      <article className="mt-12 max-w-3xl space-y-10">
        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Política de Reembolso</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Dada a natureza digital do nosso serviço, não oferecemos reembolsos após a ativação da subscrição.
            Recomendamos a utilização do período de teste gratuito para verificar a compatibilidade com os seus
            dispositivos e a qualidade do serviço antes de subscrever.
          </p>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">
            Critérios de Elegibilidade para Reembolso
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            O reembolso pode ser considerado nas seguintes circunstâncias excecionais:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-slate">
            <li>
              Falha técnica grave e comprovada no serviço, impossível de resolver no prazo de 72 horas após
              notificação por escrito.
            </li>
            <li>Cobrança duplicada ou erro de pagamento verificado e confirmado.</li>
            <li>
              Cancelamento solicitado nas primeiras 24 horas após a ativação inicial, desde que o serviço não tenha
              sido utilizado.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">
            Situações Não Elegíveis para Reembolso
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Não serão concedidos reembolsos nos seguintes casos:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-slate">
            <li>Alteração de preferências pessoais após ativação do serviço.</li>
            <li>Problemas de compatibilidade com dispositivos não verificados durante o período de teste gratuito.</li>
            <li>
              Velocidade de internet insuficiente do lado do cliente (mínimo recomendado: 10 Mbps para HD, 25 Mbps
              para 4K).
            </li>
            <li>Subscrições com mais de 24 horas de utilização ativa.</li>
            <li>Conteúdo bloqueado devido a restrições geográficas locais.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Como Solicitar um Reembolso</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Para solicitar um reembolso, siga estes passos:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-[1.6] text-slate">
            <li>
              Contacte a nossa equipa de suporte via WhatsApp ou email:{" "}
              <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
                {site.email}
              </a>
            </li>
            <li>Forneça o seu nome completo, email registado e uma razão detalhada para o seu pedido.</li>
            <li>Aguarde a nossa resposta no prazo de 5 dias úteis.</li>
            <li>
              Se aprovado, o reembolso será processado para o método de pagamento original no prazo de 7 a 14 dias
              úteis.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Direitos do Consumidor</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Esta política cumpre o Decreto-Lei n.º 24/2014, de 14 de fevereiro, relativo a contratos celebrados à
            distância e contratos celebrados fora de estabelecimentos comerciais. Ao adquirir um serviço digital com
            início imediato, o consumidor reconhece expressamente que renuncia ao direito de livre resolução nos
            termos do artigo 17.º, alínea m), do referido decreto.
          </p>
        </section>

        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Contacto</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Para questões sobre pagamentos ou reembolsos, contacte-nos via WhatsApp, disponível no nosso website, ou
            por email em{" "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
              {site.email}
            </a>
            . A nossa equipa de suporte está disponível todos os dias entre as 10h e as 22h.
          </p>
        </section>
      </article>
    </div>
  );
}
