import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import RelatedContent from "@/components/RelatedContent";
import { getPost, postCoverSrc, posts } from "@/data/blog";
import { articleJsonLd, buildMetadata, siteConfig } from "@/lib/seo";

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
      href: "/subscriptions",
      label: "Comprar IPTV Portugal",
      description: "Planos, preço e ligações.",
    },
    {
      href: "/channels",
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
      <div className="img-frame relative mt-8 aspect-[21/9]">
        <Image
          src={post.cover}
          alt={post.title}
          title={post.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 1100px"
        />
      </div>
      <div className="mx-auto mt-10 max-w-3xl space-y-5 text-[16px] leading-[1.55] text-slate">
        {post.content.map((para) => (
          <p key={para.slice(0, 32)}>{para}</p>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-3">
        <Link href="/subscriptions" className="btn btn-solid" aria-label="Comprar IPTV Agora">
          Ver planos
        </Link>
        <Link href="/installation-guides" className="btn btn-ghost">
          Guias de instalação
        </Link>
      </div>
      <RelatedContent title="Leitura e páginas relacionadas" links={related} />
    </article>
  );
}
