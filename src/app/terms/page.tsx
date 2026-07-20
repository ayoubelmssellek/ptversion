import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site } from "@/data/content";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Termos de Serviço — PortugalIPTV",
  description:
    "Termos de Serviço da PortugalIPTV. Condições de utilização do website, subscrições IPTV Portugal, pagamentos, cancelamento e contacto.",
};

const sections = [
  {
    title: "1. Objeto",
    body: `Estes Termos regulam a utilização do website e dos serviços prestados pela ${site.name}, incluindo subscrições, suporte e funcionalidades associadas.`,
  },
  {
    title: "2. Elegibilidade",
    body: "Ao utilizar os nossos serviços, o utilizador declara que:",
    list: [
      "Tem pelo menos 18 anos de idade;",
      "Fornece informações exatas e atualizadas;",
      "Utiliza o serviço em conformidade com a legislação aplicável.",
    ],
    footer:
      "Reservamo-nos o direito de recusar ou suspender o serviço caso estas condições não sejam cumpridas.",
  },
  {
    title: "3. Subscrições e Acesso ao Serviço",
    body: `${site.name} oferece diferentes planos de subscrição IPTV Portugal. Após confirmação do pagamento, o utilizador receberá os dados de acesso por email. O acesso é pessoal e intransmissível, exceto quando expressamente indicado em planos multi-dispositivo.`,
  },
  {
    title: "4. Utilização Aceitável",
    body: "O utilizador compromete-se a não:",
    list: [
      "Utilizar o serviço para fins ilegais;",
      "Partilhar credenciais de acesso de forma abusiva;",
      "Tentar aceder ou interferir com sistemas técnicos;",
      "Copiar, redistribuir ou explorar comercialmente o serviço sem autorização.",
    ],
    footer:
      "Qualquer violação pode resultar na suspensão imediata da conta, sem direito a reembolso.",
  },
  {
    title: "5. Pagamentos",
    body: "Os pagamentos são efetuados através de plataformas externas seguras. Os preços apresentados no website podem ser alterados a qualquer momento sem aviso prévio. A renovação automática apenas ocorre quando expressamente indicada no momento da compra.",
  },
  {
    title: "6. Cancelamento",
    body: (
      <>
        O utilizador pode cancelar a subscrição a qualquer momento. O cancelamento impede renovações futuras, mas não
        implica reembolso de períodos já pagos, salvo disposição em contrário na{" "}
        <Link href="/refund-policy" className="text-white underline-offset-4 hover:underline">
          Política de Reembolso
        </Link>
        .
      </>
    ),
  },
  {
    title: "7. Disponibilidade do Serviço",
    body: `${site.name} esforça-se por garantir a máxima estabilidade do serviço. No entanto:`,
    list: [
      "Não garantimos disponibilidade ininterrupta;",
      "Pode ser necessária manutenção técnica;",
      "Podem ocorrer interrupções temporárias fora do nosso controlo.",
    ],
    footer:
      "Não nos responsabilizamos por falhas resultantes de problemas de internet do utilizador ou de terceiros.",
  },
  {
    title: "8. Alterações ao Serviço",
    body: "Reservamo-nos o direito de:",
    list: [
      "Modificar funcionalidades;",
      "Atualizar sistemas;",
      "Alterar ou remover conteúdos;",
      "Suspender ou descontinuar partes do serviço.",
    ],
  },
  {
    title: "9. Propriedade Intelectual",
    body: `Todos os elementos deste website, incluindo design, texto, estrutura e marca, são propriedade da ${site.name} ou dos respetivos licenciadores. É proibida a reprodução, modificação ou utilização para fins comerciais sem autorização prévia.`,
  },
  {
    title: "10. Limitação de Responsabilidade",
    body: "Na medida permitida por lei:",
    list: [
      "Não garantimos que o serviço estará livre de erros;",
      "Não nos responsabilizamos por perdas indiretas ou danos consequenciais;",
      "Não nos responsabilizamos por falhas temporárias ou indisponibilidade.",
    ],
    footer: "O utilizador concorda em utilizar o serviço por sua conta e risco.",
  },
  {
    title: "11. Ligações Externas",
    body: "Este website pode conter ligações para websites de terceiros. Não nos responsabilizamos pelo conteúdo ou práticas desses websites.",
  },
  {
    title: "12. Proteção de Dados",
    body: (
      <>
        O tratamento de dados pessoais é realizado em conformidade com a nossa{" "}
        <Link href="/privacy-policy" className="text-white underline-offset-4 hover:underline">
          Política de Privacidade
        </Link>
        . Recomendamos a sua leitura para compreender como os dados são recolhidos e utilizados.
      </>
    ),
  },
  {
    title: "13. Alterações aos Termos",
    body: `A ${site.name} pode atualizar estes Termos a qualquer momento. A utilização continuada do website após alterações implica a aceitação dos Termos atualizados.`,
  },
  {
    title: "14. Lei Aplicável",
    body: "Estes Termos são regidos pelas leis aplicáveis em Portugal. Qualquer litígio será submetido aos tribunais competentes, em conformidade com a lei.",
  },
  {
    title: "15. Contacto",
    body: "Para questões relacionadas com estes Termos de Serviço:",
    contact: true,
  },
];

export default function TermsPage() {
  return (
    <div className="section-shell py-12 md:py-20">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Termos de Serviço", path: "/terms" },
        ]}
      />

      <header className="mt-8 max-w-3xl border-b border-line pb-10">
        <p className="label">Legal</p>
        <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">Termos de Serviço</h1>
        <p className="mt-2 text-[18px] text-slate">{site.name}</p>
        <p className="mt-6 text-[15px] leading-[1.6] text-slate">
          Bem-vindo à {site.name}. Ao aceder e utilizar o website{" "}
          <a href={siteConfig.url} className="text-white underline-offset-4 hover:underline">
            {siteConfig.url}
          </a>
          , bem como os serviços prestados, o utilizador declara que leu, compreendeu e aceitou estes Termos de Serviço.
        </p>
        <p className="mt-4 text-[15px] leading-[1.6] text-slate">
          Se não concordar com estes termos, deve cessar imediatamente a utilização do website e dos serviços.
        </p>
      </header>

      <article className="mt-12 max-w-3xl space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-[20px] tracking-[-0.3px] text-white md:text-[22px]">{section.title}</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.6] text-slate">
              {typeof section.body === "string" ? <p>{section.body}</p> : section.body}
              {section.list ? (
                <ul className="list-disc space-y-2 pl-5">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.footer ? <p>{section.footer}</p> : null}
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
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
