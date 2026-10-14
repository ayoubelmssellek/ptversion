import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/content";
import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Política de Reembolso",
  description:
    "Política de Reembolso da PortugalIPTV: elegibilidade, prazo de 7 dias e como solicitar reembolso do serviço IPTV.",
  path: "/politica-de-reembolso",
});

export default function RefundPolicyPage() {
  return (
    <div className="section-shell py-12 md:py-20">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Política de Reembolso", path: "/politica-de-reembolso" },
        ]}
      />

      <header className="mt-8 max-w-3xl border-b border-line pb-10">
        <p className="label">Legal</p>
        <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">Política de Reembolso</h1>
        <p className="mt-6 text-[15px] leading-[1.6] text-slate">
          A {site.name} recomenda um <strong className="text-white">teste gratuito de 24 horas</strong> (sob pedido ao
          suporte) para avaliar compatibilidade antes de pagar. Após a compra, aplica-se uma{" "}
          <strong className="text-white">garantia de satisfação de 7 dias</strong> nos termos abaixo. Isto não é IPTV
          grátis ilimitado — o teste e a garantia existem para reduzir risco na primeira experiência.
        </p>
      </header>

      <article className="mt-12 max-w-3xl space-y-10">
        <section>
          <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">Política de Reembolso</h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-slate">
            Pedidos de reembolso no âmbito da garantia de 7 dias são analisados caso a caso. Utilizar o teste de 24 horas
            antes de pagar continua a ser a melhor forma de validar dispositivos e rede. Após aprovação, o valor é
            devolvido ao método de pagamento original.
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
              Cancelamento solicitado dentro da garantia de 7 dias após a ativação inicial, sujeito a análise e às
              exclusões listadas abaixo.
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
            <li>Subscrições fora do prazo da garantia de 7 dias ou uso abusivo do serviço (partilha massiva, revenda).</li>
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
