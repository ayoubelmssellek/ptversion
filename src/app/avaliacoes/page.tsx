import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ReviewForm from "@/components/reviews/ReviewForm";
import ReviewStars from "@/components/reviews/ReviewStars";
import { formatRatingLabel, getReviewStats, reviews } from "@/data/reviews";
import { buildMetadata, reviewsProductJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Avaliações IPTV Portugal — clientes PortugalIPTV",
  description:
    "Avaliações de clientes PortugalIPTV em Portugal: instalação, canais, desporto e suporte. Veja opiniões e deixe a sua avaliação.",
  path: "/avaliacoes",
});

const breadcrumbItems = [
  { name: "Início", path: "/" },
  { name: "Avaliações", path: "/avaliacoes" },
];

export default function AvaliacoesPage() {
  const stats = getReviewStats();

  return (
    <>
      <JsonLd data={reviewsProductJsonLd()} />
      <section className="section-shell pb-10 pt-24 md:pb-12 md:pt-28">
        <Breadcrumbs items={breadcrumbItems} />
        <p className="animate-rise mt-6 label text-white/70">Opiniões de clientes</p>
        <h1 className="animate-rise-delay-1 mt-4 max-w-3xl text-[36px] tracking-[-1px] text-white md:text-[48px]">
          Avaliações PortugalIPTV
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-2xl text-[16px] leading-[1.5] text-slate md:text-[18px]">
          Média <strong className="text-white">{stats.ratingValue.toFixed(1).replace(".", ",")}/5</strong> com{" "}
          <strong className="text-white">{stats.reviewCount}</strong> avaliações publicadas (
          {formatRatingLabel(stats)}). Novas submissões são revistas antes de aparecerem aqui.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#enviar-avaliacao" className="btn btn-solid">
            Deixar avaliação
          </a>
          <Link href="/precos" className="btn btn-ghost">
            Ver planos
          </Link>
        </div>
      </section>

      <section className="section-shell pb-16 md:pb-20" aria-labelledby="lista-avaliacoes">
        <h2 id="lista-avaliacoes" className="text-[24px] text-white md:text-[28px]">
          Todas as avaliações
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="border-t border-line pt-5">
              <ReviewStars rating={review.rating} />
              <p className="mt-3 text-[14px] leading-[1.55] text-slate">&ldquo;{review.comment}&rdquo;</p>
              <p className="mt-4 text-[13px] text-white">
                {review.author}
                <span className="text-muted"> · {review.location}</span>
              </p>
              <time className="mt-1 block text-[12px] text-muted" dateTime={review.date}>
                {new Date(review.date).toLocaleDateString("pt-PT", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-shell pb-20 md:pb-28" aria-labelledby="enviar-avaliacao">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div>
            <p className="label">Partilhe a experiência</p>
            <h2 className="mt-3 text-[24px] text-white md:text-[28px]">Quer aparecer aqui?</h2>
            <p className="mt-3 text-[15px] leading-[1.55] text-slate">
              Preencha o formulário. Recebemos a avaliação por email, filtramos spam, e só publicamos o que for útil
              para outros clientes em Portugal.
            </p>
            <p className="mt-4 text-[13px] text-muted">
              Já é cliente? Mencione o dispositivo (Smart TV, Fire Stick…) e se usa desporto ou VOD — ajuda quem está a
              escolher plano.
            </p>
          </div>
          <ReviewForm />
        </div>
      </section>
    </>
  );
}
