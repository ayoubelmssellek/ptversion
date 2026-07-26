import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { getGuide, guides } from "@/data/guides";
import { buildMetadata, faqJsonLd, howToJsonLd } from "@/lib/seo";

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
    path: `/installation-guides/${guide.slug}`,
  });
}

export default async function DeviceGuidePage({ params }: { params: Promise<{ device: string }> }) {
  const { device } = await params;
  const guide = getGuide(device);
  if (!guide) notFound();

  const otherGuides = guides
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 3)
    .map((g) => ({
      href: `/installation-guides/${g.slug}`,
      label: g.title,
      description: g.short,
    }));

  const relatedBlog =
    guide.slug === "android"
      ? {
          href: "/blog/iptv-android-portugal-como-instalar",
          label: "IPTV Android — erros e troubleshooting",
          description: "Invalid details, streams vazios e rede — não o HowTo.",
        }
      : guide.slug === "firestick"
        ? {
            href: "/blog/iptv-smarters-pro-portugal",
            label: "IPTV Smarters Pro — login e erros",
            description: "Xtream e mensagens do player (instalação = este guia).",
          }
        : guide.slug === "ios"
          ? {
              href: "/blog/setup-streaming-on-iphone-ipad",
              label: "Streaming no iPhone e iPad",
              description: "Hábitos e rede em iOS.",
            }
          : {
              href: "/blog/top-apps-for-firestick-2026",
              label: "Comparar apps IPTV",
              description: "Smarters vs TiviMate — só comparação.",
            };

  return (
    <article className="section-shell py-16 md:py-24">
      <JsonLd
        data={howToJsonLd({
          name: `Como instalar IPTV — ${guide.title}`,
          description: guide.short,
          path: `/installation-guides/${guide.slug}`,
          steps: guide.steps,
        })}
      />
      {guide.faqs && guide.faqs.length > 0 ? <JsonLd data={faqJsonLd(guide.faqs)} /> : null}
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Instalação IPTV", path: "/installation-guides" },
          { name: guide.title, path: `/installation-guides/${guide.slug}` },
        ]}
      />
      <Link href="/installation-guides" className="text-[14px] text-slate hover:text-white">
        ← Todos os guias de instalação
      </Link>
      <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">{guide.title}</h1>
      <p className="mt-4 max-w-3xl text-[16px] text-slate">{guide.intro}</p>

      <section className="mt-10 border border-line bg-deep p-6 md:p-8">
        <h2 className="text-[20px] text-white">O que precisa</h2>
        <ul className="mt-4 space-y-2 text-[14px] text-slate">
          {guide.needs.map((n) => (
            <li key={n}>— {n}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-[20px] text-white">Passos para instalar IPTV</h2>
        {guide.steps.map((step, i) => (
          <div key={step.title} className="border border-line bg-black p-5">
            <h3 className="text-[16px] font-medium text-white">
              <span className="text-slate">{i + 1}.</span> {step.title}
            </h3>
            <p className="mt-2 text-[14px] text-slate">{step.body}</p>
          </div>
        ))}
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
                <p className="mt-2 text-[14px] text-slate">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver planos IPTV">
          Ver planos
        </Link>
        <Link href="/channels" className="btn btn-ghost">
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
            href: "/subscriptions",
            label: "Ver planos PortugalIPTV",
            description: "Ativação e credenciais após o pagamento.",
          },
          {
            href: "/channels",
            label: "Ver canais PT",
            description: "RTP, SIC, TVI e desporto.",
          },
          relatedBlog,
          ...otherGuides,
        ]}
      />
    </article>
  );
}
