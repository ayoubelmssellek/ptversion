import Link from "next/link";
import ReviewStars from "@/components/reviews/ReviewStars";
import { formatRatingLabel, getFeaturedReviews, getReviewStats } from "@/data/reviews";

export default function ClientReviews() {
  const stats = getReviewStats();
  const featured = getFeaturedReviews();

  return (
    <section className="section-shell py-16 md:py-20" aria-labelledby="reviews-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label">Avaliações de clientes</p>
          <h2
            id="reviews-heading"
            className="mt-3 text-[28px] tracking-[-0.6px] text-white md:text-[36px]"
          >
            O que dizem quem já usa
          </h2>
          <p className="mt-3 text-[15px] leading-[1.5] text-slate">
            Média <strong className="text-white">{stats.ratingValue.toFixed(1).replace(".", ",")}</strong> em{" "}
            <strong className="text-white">{stats.reviewCount}</strong> avaliações — veja mais na página de
            avaliações ou deixe a sua.
          </p>
        </div>
        <p className="text-[13px] text-muted">{formatRatingLabel(stats)}</p>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((review) => (
          <li key={review.id} className="border-t border-line pt-5">
            <ReviewStars rating={review.rating} />
            <p className="mt-3 text-[14px] leading-[1.55] text-slate">&ldquo;{review.comment}&rdquo;</p>
            <p className="mt-4 text-[13px] text-white">
              {review.author}
              <span className="text-muted"> · {review.location}</span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/avaliacoes" className="btn btn-ghost">
          Ver todas as avaliações
        </Link>
        <Link href="/avaliacoes#enviar-avaliacao" className="btn btn-solid">
          Deixar avaliação
        </Link>
      </div>
    </section>
  );
}
