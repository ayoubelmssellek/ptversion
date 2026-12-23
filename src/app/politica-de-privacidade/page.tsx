import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/content";
import { buildMetadata, siteConfig } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Política de Privacidade",
  description:
    "Política de Privacidade da PortugalIPTV: como recolhemos, utilizamos e protegemos os dados pessoais (RGPD).",
  path: "/politica-de-privacidade",
});

const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "4381704792142546").replace(/\D/g, "");

const sections = [
  {
    title: "1. Responsável pelo Tratamento de Dados",
    body: "A entidade responsável pelo tratamento dos dados pessoais é:",
    contact: true,
    footer:
      "Para questões relacionadas com proteção de dados ou exercício dos seus direitos ao abrigo do Regulamento Geral sobre a Proteção de Dados (RGPD), pode contactar-nos através do email indicado acima.",
  },
  {
    title: "2. Dados Pessoais Recolhidos",
    body: "Podemos recolher os seguintes dados pessoais:",
    list: [
      "Nome (quando fornecido pelo utilizador)",
      "Endereço de email",
      "Número de telefone (quando aplicável)",
      "Dados de pagamento (processados por terceiros)",
      "Endereço IP, agente do navegador e identificadores de cookies da Meta nas páginas de preços, packs e checkout (ver secção 7)",
    ],
    footer:
      "Apenas recolhemos os dados estritamente necessários para prestar os nossos serviços e melhorar a experiência do utilizador.",
  },
  {
    title: "3. Finalidades do Tratamento",
    body: "Os dados pessoais recolhidos são utilizados para:",
    list: [
      "Processar subscrições e encomendas.",
      "Enviar dados de acesso ao serviço.",
      "Fornecer suporte ao cliente.",
      "Melhorar o desempenho e funcionalidade do website.",
      "Medir a eficácia dos nossos anúncios na Meta (Facebook e Instagram).",
      "Cumprir obrigações legais e fiscais.",
      "Prevenir fraudes e uso indevido do serviço.",
    ],
    footer:
      "Não utilizamos os dados para finalidades não autorizadas ou incompatíveis com as finalidades descritas acima.",
  },
  {
    title: "4. Base Legal para o Tratamento",
    body: "O tratamento de dados pessoais baseia-se nas seguintes bases legais:",
    list: [
      "Execução de contrato (prestação do serviço solicitado)",
      "Consentimento do utilizador",
      "Cumprimento de obrigações legais",
      "Interesse legítimo na gestão e melhoria do serviço.",
    ],
  },
  {
    title: "5. Processamento de Pagamentos",
    body: `Os pagamentos são processados através de plataformas externas seguras. A ${site.name} não armazena dados completos de cartões bancários. As entidades responsáveis pelo processamento de pagamentos tratam os dados de acordo com as suas próprias políticas de privacidade e normas de segurança.`,
  },
  {
    title: "6. Partilha de Dados com Terceiros",
    body: "Os dados podem ser partilhados com:",
    list: [
      "Fornecedores de alojamento e infraestrutura técnica",
      "Processadores de pagamentos",
      "Meta Platforms Ireland Ltd., para medição de anúncios (ver secção 7)",
      "Serviços de email ou suporte",
      "Entidades legais quando exigido por lei.",
    ],
    footer: "Não vendemos, alugamos nem comercializamos dados pessoais a terceiros.",
  },
  {
    title: "7. Cookies, Pixel da Meta e Tecnologias Similares",
    body: `Nas páginas de preços, de packs e de checkout utilizamos o Pixel da Meta (Meta Platforms Ireland Ltd., ID do pixel ${META_PIXEL_ID}) e a API de Conversões da Meta. A finalidade é medir a eficácia dos nossos anúncios no Facebook e Instagram: visitas a essas páginas, início de checkout e compras concluídas. As restantes páginas do website não carregam o pixel.`,
    list: [
      "Dados enviados à Meta: páginas visitadas (apenas as indicadas acima), endereço IP, agente do navegador, identificadores dos cookies _fbp e _fbc, valor e referência da encomenda e o email em formato cifrado (hash SHA-256).",
      "Cookies da Meta: _fbp (identificador do navegador) e _fbc (identificador do clique no anúncio), com duração de 90 dias.",
      "Para associar o pagamento confirmado à visita, guardamos o IP, o agente do navegador e os identificadores _fbp/_fbc da encomenda no nosso servidor durante 24 horas, sendo depois eliminados automaticamente.",
      "Após o envio, a Meta conserva estes dados de acordo com a sua própria Política de Privacidade (facebook.com/privacy/policy).",
      "Cookies ou armazenamento técnico essencial, quando o alojamento ou o fluxo de checkout os definir (sessão, segurança, funcionamento), incluindo o registo de que viu o aviso de cookies.",
    ],
    footer:
      "Pode bloquear ou apagar os cookies nas definições do seu navegador e gerir os anúncios que vê nas definições de anúncios da Meta. Não utilizamos outras ferramentas de análise ou publicidade de terceiros.",
  },
  {
    title: "8. Conservação de Dados",
    body: "Os dados pessoais são conservados apenas pelo período necessário para:",
    list: [
      "Cumprimento das finalidades descritas",
      "Cumprimento de obrigações legais",
      "Resolução de eventuais litígios",
    ],
    footer: "Após este período, os dados são eliminados de forma segura ou anonimizados.",
  },
  {
    title: "9. Direitos dos Titulares dos Dados",
    body: "Ao abrigo do RGPD, o utilizador tem o direito de:",
    list: [
      "Aceder aos seus dados pessoais",
      "Solicitar a correção de dados incorretos",
      "Solicitar a eliminação dos dados",
      "Solicitar a limitação do tratamento",
      "Solicitar a portabilidade dos dados",
      "Opor-se ao tratamento",
      "Retirar o consentimento a qualquer momento",
    ],
    footer: (
      <>
        Para exercer qualquer direito, deve contactar-nos através de:{" "}
        <a href={`mailto:${site.email}`} className="text-white underline-offset-4 hover:underline">
          {site.email}
        </a>
      </>
    ),
  },
  {
    title: "10. Segurança dos Dados",
    body: "Adotámos medidas técnicas e organizacionais adequadas para proteger os dados pessoais contra:",
    list: [
      "Acesso não autorizado",
      "Perda, destruição ou alteração",
      "Divulgação indevida",
    ],
    footer:
      "Apesar das medidas implementadas, nenhum sistema online pode garantir segurança absoluta.",
  },
  {
    title: "11. Ligações para Websites Externos",
    body: "Este website pode conter ligações para websites de terceiros. Não nos responsabilizamos pelas políticas de privacidade ou conteúdo desses websites. Recomendamos que consulte as respetivas políticas antes de fornecer dados pessoais.",
  },
  {
    title: "12. Alterações à Política de Privacidade",
    body: "Reservamo-nos o direito de alterar esta Política de Privacidade a qualquer momento. As alterações entram em vigor após a sua publicação no website. Recomendamos que consulte periodicamente esta página.",
  },
  {
    title: "13. Contacto",
    body: "Para questões relacionadas com esta Política de Privacidade ou com o tratamento de dados pessoais, pode contactar:",
    contact: true,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="section-shell py-12 md:py-20">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Política de Privacidade", path: "/politica-de-privacidade" },
        ]}
      />

      <header className="mt-8 max-w-3xl border-b border-line pb-10">
        <p className="label">Legal</p>
        <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">Política de Privacidade</h1>
        <p className="mt-2 text-[18px] text-slate">{site.name}</p>
        <p className="mt-6 text-[15px] leading-[1.6] text-slate">
          Esta Política de Privacidade descreve como a {site.name}, através do website{" "}
          <a href={siteConfig.url} className="text-white underline-offset-4 hover:underline">
            {siteConfig.url}
          </a>
          , recolhe, utiliza, armazena e protege os dados pessoais dos seus utilizadores.
        </p>
        <p className="mt-4 text-[15px] leading-[1.6] text-slate">
          Ao utilizar este website, o utilizador declara ter lido, compreendido e aceite os termos desta Política de
          Privacidade.
        </p>
      </header>

      <article className="mt-12 max-w-3xl space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">{section.title}</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.6] text-slate">
              {typeof section.body === "string" ? <p>{section.body}</p> : section.body}
              {section.contact ? (
                <ul className="space-y-2">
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
              ) : null}
              {section.list ? (
                <ul className="list-disc space-y-2 pl-5">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.footer ? (
                typeof section.footer === "string" ? <p>{section.footer}</p> : section.footer
              ) : null}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
