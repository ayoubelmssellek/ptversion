import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { getPost, postCoverSrc, posts } from "@/data/blog";
import TrialPromo from "@/components/TrialPromo";
import { SHOW_24H_TRIAL } from "@/lib/features";
import { articleJsonLd, buildMetadata, faqJsonLd, siteConfig } from "@/lib/seo";
import { buildContactWhatsAppUrl, buildTestWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Artigo" };
  const cover = postCoverSrc(post.cover);
  const ogImage = cover.startsWith("http") ? cover : cover;
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    image: ogImage,
  });
}

/** Friendly anchors for bare `/path` mentions (varied, not over-optimized). */
const INTERNAL_PATH_LABELS: Record<string, string> = {
  "/": "início PortugalIPTV",
  "/precos": "Preços",
  "/canais": "Canais",
  "/perguntas-frequentes": "perguntas frequentes",
  "/aplicacoes": "Aplicações",
  "/sobre-nos": "Sobre nós",
  "/renovar": "renovar",
  "/politica-de-reembolso": "Política de Reembolso",
  "/termos": "Termos",
  "/politica-de-privacidade": "Privacidade",
  "/o-que-e-iptv": "o que é IPTV",
  "/guias-instalacao": "guias de instalação",
  "/pack-trimestral": "Pack Trimestral",
  "/pack-basico": "Pack Básico",
  "/pack-premium": "Pack Premium",
  "/pack-familia": "Pack Família",
  "/conversor-m3u-xtream": "conversor M3U ↔ Xtream",
  "/verificador-conta-iptv": "verificador de conta",
  "/atualizar-lista-m3u": "atualizar lista M3U",
  "/iptv-portugal-whatsapp": "WhatsApp PortugalIPTV",
  "/revendedores": "Revendedores",
  "/blog": "blog",
  "/blog/teste-iptv-portugal": "teste IPTV Portugal",
  "/blog/melhor-iptv-portugal-2026": "melhor IPTV Portugal 2026",
  "/blog/iptv-legal-portugal": "IPTV legal / listas",
  "/blog/iptv-smarters-pro-portugal": "IPTV Smarters Pro",
  "/blog/iptv-nao-funciona-buffering-portugal": "guia de buffering",
  "/blog/iptv-portugal-preco-planos": "como ler o preço IPTV",
  "/blog/iptv-sport-tv-portugal": "Sport TV no IPTV",
  "/blog/iptv-liga-portugal-e-benfica-tv": "Liga Portugal e Benfica TV",
  "/blog/iptv-vs-tv-cabo-portugal": "IPTV vs TV cabo",
  "/blog/iptv-barato-portugal": "IPTV barato Portugal",
  "/blog/ver-tv-portuguesa-no-estrangeiro": "TV portuguesa no estrangeiro",
  "/blog/iptv-portugal-em-franca": "IPTV Portugal em França",
  "/blog/iptv-portugal-na-suica": "IPTV Portugal na Suíça",
  "/blog/iptv-multiplos-dispositivos-portugal": "IPTV em vários dispositivos",
  "/blog/mundial-2026-iptv-portugal": "Mundial 2026 IPTV",
  "/blog/internet-para-iptv": "internet para IPTV",
  "/blog/ver-futebol-iptv-portugal": "ver futebol em IPTV",
  "/blog/iptv-para-familias-portugal": "IPTV para famílias",
  "/blog/iptv-canais-em-falta": "canais em falta",
  "/blog/epg-nao-carrega": "EPG não carrega",
  "/blog/o-que-e-m3u": "o que é M3U",
  "/blog/xtream-codes-portugal": "Xtream Codes",
  "/blog/tivimate-portugal": "TiviMate Portugal",
  "/blog/tivimate-vs-iptv-smarters-pro": "TiviMate vs Smarters",
  "/blog/iptv-tuga": "IPTV tuga",
  "/blog/vpn-iptv-portugal": "VPN para IPTV",
  "/blog/vantagens-iptv-portugal": "vantagens do IPTV",
  "/blog/glossario-iptv-portugal": "glossário IPTV",
  "/blog/iptv-4k-portugal": "IPTV 4K Portugal",
  "/blog/iptv-box-portugal": "box IPTV Portugal",
  "/blog/melhor-app-iptv-portugal": "melhor app IPTV",
  "/blog/checklist-iptv-portugal": "checklist IPTV",
  "/blog/iptv-stream-em-direto-portugal": "IPTV stream em direto",
  "/blog/iptv-portugal-iphone-ipad": "IPTV iPhone e iPad",
  "/blog/iptv-android-portugal-como-instalar": "IPTV Android Portugal",
  "/guias-instalacao/android": "guia Android",
  "/guias-instalacao/firestick": "guia Fire Stick",
  "/guias-instalacao/smart-tv": "guia Smart TV",
};

const linkClass = "text-white underline-offset-4 hover:underline";

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

function renderInline(text: string) {
  const parts: ReactNode[] = [];
  // [anchor](https://…|/internal) OR bare /internal-path
  const re =
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[a-zA-Z0-9][a-zA-Z0-9\-\/#]*)\)|(\/(?:[a-z0-9]+(?:-[a-z0-9]+)*)(?:\/(?:[a-z0-9]+(?:-[a-z0-9]+)*))*(?:#[a-z0-9\-]+)?)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));

    if (match[1] && match[2]) {
      const label = match[1];
      const href = match[2];
      if (isExternalHref(href)) {
        parts.push(
          <a key={`a-${key++}`} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {label}
          </a>,
        );
      } else {
        parts.push(
          <Link key={`a-${key++}`} href={href} className={linkClass}>
            {label}
          </Link>,
        );
      }
    } else if (match[3]) {
      const href = match[3];
      const base = href.split("#")[0] || href;
      const label = INTERNAL_PATH_LABELS[base] || INTERNAL_PATH_LABELS[href] || href.replace(/^\//, "");
      parts.push(
        <Link key={`a-${key++}`} href={href} className={linkClass}>
          {label}
        </Link>,
      );
    }

    last = match.index + match[0].length;
  }

  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? parts : text;
}

function BlogBodyBlock({ block }: { block: string }) {
  if (block.startsWith("### ")) {
    return (
      <h3 className="pt-2 text-[22px] tracking-[-0.4px] text-white md:text-[24px]">{block.slice(4)}</h3>
    );
  }
  if (block.startsWith("## ")) {
    return (
      <h2 className="pt-4 text-[28px] tracking-[-0.6px] text-white md:text-[32px]">{block.slice(3)}</h2>
    );
  }
  return <p>{renderInline(block)}</p>;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const hubLinks = [
    {
      href: "/",
      label: "IPTV Portugal — início",
      description: "PortugalIPTV: oferta e como começar.",
    },
    {
      href: "/precos",
      label: "Comprar IPTV Portugal",
      description: "Planos, preço e ligações.",
    },
    {
      href: "/canais",
      label: "Canais IPTV Portugal",
      description: "PT, Sport TV e desporto.",
    },
  ];

  const relatedMap = new Map<string, { href: string; label: string; description?: string }>();
  for (const link of [...hubLinks, ...(post.relatedPaths || [])]) {
    if (!relatedMap.has(link.href)) relatedMap.set(link.href, link);
  }
  const related = Array.from(relatedMap.values()).slice(0, 6);

  const coverSrc = postCoverSrc(post.cover);

  return (
    <article className="section-shell py-16 md:py-24">
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          datePublished: post.date,
          dateModified: post.updated,
          image: coverSrc.startsWith("http") ? coverSrc : new URL(coverSrc, siteConfig.url).toString(),
        })}
      />
      {post.faqs && post.faqs.length > 0 ? <JsonLd data={faqJsonLd(post.faqs)} /> : null}
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Blog IPTV", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Link href="/blog" className="text-[14px] text-slate hover:text-white">
        ← Voltar ao blog
      </Link>
      <h1 className="mt-4 max-w-3xl text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        {post.title}
      </h1>
      <p className="mt-3 text-[13px] text-muted">
        <time dateTime={post.date}>{post.date}</time>
        {post.updated ? (
          <>
            {" "}
            · atualizado <time dateTime={post.updated}>{post.updated}</time>
          </>
        ) : null}{" "}
        · {post.minutes} min de leitura · PortugalIPTV
      </p>
      {slug === "teste-iptv-portugal" ? (
        <div className="mt-8 max-w-3xl border border-line bg-surface px-5 py-6 md:px-8 md:py-7">
          <p className="text-[13px] font-medium uppercase tracking-[0.04em] text-muted">Pedido rápido</p>
          <h2 className="mt-2 text-[22px] tracking-[-0.4px] text-white md:text-[26px]">
            Já percebeu o que é o teste? Peça no WhatsApp
          </h2>
          <p className="mt-3 text-[15px] leading-[1.5] text-slate">
            24 horas sob pedido — valide Smart TV, app e rede. Não é IPTV grátis ilimitado. Leia o guia abaixo e,
            quando estiver pronto, abra o WhatsApp com a mensagem já preenchida.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <TrialPromo>
              <a
                href={buildTestWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
                aria-label="Pedir teste de 24 horas no WhatsApp"
              >
                Pedir teste no WhatsApp
              </a>
            </TrialPromo>
            {!SHOW_24H_TRIAL ? (
              <a
                href={buildContactWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
                aria-label="Falar no WhatsApp"
              >
                Falar no WhatsApp
              </a>
            ) : null}
            <Link href="/precos" className="btn btn-ghost">
              Ver planos
            </Link>
          </div>
        </div>
      ) : null}
      <div className="img-frame relative mt-8 aspect-[21/9]">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          title={post.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 1100px"
        />
      </div>
      <div className="mx-auto mt-10 max-w-3xl space-y-5 text-[16px] leading-[1.55] text-slate">
        {post.content.map((block) => (
          <BlogBodyBlock key={block.slice(0, 48)} block={block} />
        ))}
      </div>
      {post.faqs && post.faqs.length > 0 ? (
        <div className="mx-auto mt-12 max-w-3xl space-y-6">
          <h2 className="text-[28px] tracking-[-0.6px] text-white md:text-[32px]">FAQ</h2>
          {post.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="text-[18px] text-white">{faq.q}</h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-slate">{renderInline(faq.a)}</p>
            </div>
          ))}
        </div>
      ) : null}
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <Link href="/precos" className="btn btn-solid" aria-label="Comprar IPTV Agora">
          Ver planos
        </Link>
        <Link href="/guias-instalacao" className="btn btn-ghost">
          Guias de instalação
        </Link>
        <TrialPromo>
          {slug === "teste-iptv-portugal" ? (
            <a
              href={buildTestWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              aria-label="Pedir teste de 24 horas no WhatsApp"
            >
              Pedir teste no WhatsApp
            </a>
          ) : (
            <Link href="/blog/teste-iptv-portugal" className="btn btn-ghost">
              Pedir teste 24h
            </Link>
          )}
        </TrialPromo>
        {!SHOW_24H_TRIAL ? (
          <a
            href={buildContactWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
            aria-label="Falar no WhatsApp"
          >
            Falar no WhatsApp
          </a>
        ) : null}
      </div>
      <RelatedContent title="Leitura e páginas relacionadas" links={related} />
    </article>
  );
}
