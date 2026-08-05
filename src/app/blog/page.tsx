import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedContent from "@/components/RelatedContent";
import { posts } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog IPTV Portugal — Guias e Dicas",
  description:
    "Blog IPTV Portugal: como escolher serviço, melhores apps, stream em direto e instalação em iPhone e Apple TV.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="section-shell py-16 md:py-24">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Blog IPTV", path: "/blog" },
        ]}
      />
      <p className="label">Guias e dicas</p>
      <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Blog IPTV Portugal
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] text-slate">
        Guias de instalação, melhores apps IPTV e dicas para Smart TV, Android e Apple TV.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <div className="img-frame relative aspect-[16/9]">
              <Image
                src={post.cover}
                alt={post.coverAlt}
                title={post.title}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
            <p className="mt-4 text-[13px] text-muted">
              {post.date} · {post.minutes} min de leitura
            </p>
            <h2 className="mt-2 text-[24px] text-white group-hover:text-slate">{post.title}</h2>
            <p className="mt-2 text-[14px] text-slate">{post.excerpt}</p>
          </Link>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver Planos IPTV">
          Ver Planos
        </Link>
        <Link href="/installation-guides" className="btn btn-ghost">
          Guias de instalação
        </Link>
      </div>
      <RelatedContent
        title="Clusters relacionados"
        links={[
          {
            href: "/installation-guides",
            label: "Hub de instalação",
            description: "Tutoriais por dispositivo.",
          },
          {
            href: "/subscriptions",
            label: "Comprar IPTV",
            description: "Planos e preços.",
          },
          {
            href: "/channels",
            label: "Canais IPTV Portugal",
            description: "O que pode ver em direto.",
          },
          {
            href: "/why-us",
            label: "Porquê a PortugalIPTV",
            description: "Diferenciação do serviço.",
          },
        ]}
      />
    </div>
  );
}
