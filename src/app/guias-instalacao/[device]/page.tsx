import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { getGuide, guides } from "@/data/guides";
import { buildMetadata, faqJsonLd, howToJsonLd } from "@/lib/seo";

/** Visible FAQ may wrap “Política de Reembolso”; schema uses plain guide.faqs strings. */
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

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ device: string }> }) {
  const { device } = await params;
  const guide = getGuide(device);
  if (!guide) return { title: "Guia de instalação" };
  return buildMetadata({
    title: guide.seoTitle || `${guide.title} — Como instalar IPTV`,
    description: guide.seoDescription || guide.short,
    path: `/guias-instalacao/${guide.slug}`,
  });
}

export default async function DeviceGuidePage({ params }: { params: Promise<{ device: string }> }) {
  const { device } = await params;
  const guide = getGuide(device);
  if (!guide) notFound();

  const breadcrumbItems = [
    { name: "Início", path: "/" },
    { name: "Aplicações", path: "/aplicacoes" },
    { name: "Guias de instalação", path: "/guias-instalacao" },
    { name: guide.title, path: `/guias-instalacao/${guide.slug}` },
  ];

  const otherGuides = guides
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 3)
    .map((g) => ({
      href: `/guias-instalacao/${g.slug}`,
      label: g.title,
      description: g.short,
    }));

  const relatedBlog =
    guide.slug === "android"
      ? {
          href: "/blog/iptv-android-portugal-como-instalar",
          label: "IPTV Android — erros e diagnóstico",
          description: "Invalid details, streams vazios e rede — não o guia de instalação.",
        }
      : guide.slug === "firestick"
        ? {
            href: "/blog/iptv-smarters-pro-portugal",
            label: "IPTV Smarters Pro — login e erros",
            description: "Xtream e mensagens do player (instalação = este guia).",
          }
        : guide.slug === "ios"
          ? {
              href: "/blog/iptv-portugal-iphone-ipad",
              label: "IPTV no iPhone e iPad",
              description: "Hábitos e rede em iOS.",
            }
          : {
              href: "/blog/iptv-nao-funciona-buffering-portugal",
              label: "IPTV não funciona / buffering",
              description: "Checklist de rede e qualidade.",
            };

  const androidExtraLinks =
    guide.slug === "android"
      ? [
          {
            href: "/blog/iptv-smarters-pro-portugal",
            label: "IPTV Smarters Pro — login",
            description: "Campos Xtream e erros do player.",
          },
          {
            href: "/blog/iptv-nao-funciona-buffering-portugal",
            label: "IPTV não funciona / buffering",
            description: "Checklist de rede e qualidade.",
          },
        ]
      : [];

  const jsonLd = [
    howToJsonLd({
      name: `Como instalar IPTV — ${guide.title}`,
      description: guide.short,
      path: `/guias-instalacao/${guide.slug}`,
      steps: guide.steps,
    }),
    ...(guide.faqs && guide.faqs.length > 0 ? [faqJsonLd(guide.faqs)] : []),
  ];

  return (
    <article className="section-shell py-16 md:py-24">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={breadcrumbItems} />
      <div className="flex flex-wrap gap-4 text-[14px]">
        <Link href="/aplicacoes" className="text-slate hover:text-white">
          ← Aplicações IPTV
        </Link>
        <Link href="/guias-instalacao" className="text-slate hover:text-white">
          Todos os guias
        </Link>
      </div>
      <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">{guide.title}</h1>
      <p className="mt-4 max-w-3xl text-[16px] text-slate">{guide.intro}</p>

      <section className="mt-10 border border-line bg-deep p-6 md:p-8">
        <h2 className="text-[20px] text-white">Antes de começar</h2>
        <ul className="mt-4 space-y-2 text-[14px] text-slate">
          {guide.needs.map((n) => (
            <li key={n}>— {n}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-[20px] text-white">Passos para instalar IPTV</h2>
        <ol className="mt-4 space-y-4">
          {guide.steps.map((step, i) => (
            <li key={step.title} className="border border-line bg-black p-5">
              <h3 className="text-[16px] font-medium text-white">
                <span className="text-slate">{i + 1}.</span> {step.title}
              </h3>
              <p className="mt-2 text-[14px] text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {guide.sections?.map((section) => (
        <section key={section.heading} className="mt-10 max-w-3xl">
          <h2 className="text-[20px] text-white">{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 48)} className="mt-3 text-[15px] leading-7 text-slate">
              {p}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-8 border border-line bg-surface p-6">
        <h2 className="text-[20px] text-white">Dicas</h2>
        <ul className="mt-3 space-y-2 text-[14px] text-slate">
          {guide.tips.map((t) => (
            <li key={t}>— {t}</li>
          ))}
        </ul>
      </section>

      {guide.faqs && guide.faqs.length > 0 ? (
        <section className="mt-10 max-w-3xl">
          <h2 className="text-[20px] text-white">Perguntas frequentes</h2>
          <div className="mt-4 space-y-4">
            {guide.faqs.map((f) => (
              <div key={f.q} className="border border-line bg-deep p-5">
                <h3 className="text-[16px] font-medium text-white">{f.q}</h3>
                <p className="mt-2 text-[14px] text-slate">{withRefundPolicyLink(f.a)}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/precos" className="btn btn-solid" aria-label="Ver planos IPTV">
          Ver planos
        </Link>
        <Link href="/canais" className="btn btn-ghost">
          Canais Sport TV e PT
        </Link>
        <Link href="/blog/iptv-nao-funciona-buffering-portugal" className="btn btn-ghost">
          IPTV com buffering?
        </Link>
      </div>

      <RelatedContent
        title="Mais guias e compra"
        links={[
          {
            href: "/aplicacoes",
            label: "Hub de aplicações IPTV",
            description: "Visão geral de dispositivos e players.",
          },
          {
            href: "/guias-instalacao",
            label: "Todos os guias de instalação",
            description: "Router por dispositivo.",
          },
          {
            href: "/precos",
            label: "Consultar os nossos planos",
            description: "Ativação e credenciais após o pagamento.",
          },
          {
            href: "/canais",
            label: "Ver canais PT",
            description: "RTP, SIC, TVI e desporto.",
          },
          relatedBlog,
          ...androidExtraLinks,
          ...otherGuides,
        ]}
      />
    </article>
  );
}
