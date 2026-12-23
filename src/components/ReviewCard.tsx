import type { CustomerReview } from '../data/reviews';
import { formatReviewDate } from '../lib/reviews';
import { StarRatingDisplay } from './StarRating';

interface ReviewCardProps {
  review: CustomerReview;
  compact?: boolean;
}

export function ReviewCard({ review, compact = false }: ReviewCardProps) {
  const formattedDate = formatReviewDate(review.createdAt);

  return (
    <article
      className={`bg-white border border-slate-200 rounded-md flex flex-col justify-between gap-4 ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'
      }`}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StarRatingDisplay rating={review.rating} size="sm" />
            <span className="font-mono text-xs font-semibold text-[#101418] tabular-nums">
              {review.rating}.0
            </span>
          </div>
          {formattedDate && (
            <time
              dateTime={review.createdAt}
              className="text-xs text-[#475569] tabular-nums whitespace-nowrap"
            >
              {formattedDate}
            </time>
          )}
        </div>

        <p className="text-xs font-semibold text-[#8A6800]">
          {review.serviceUsed}
        </p>

        <blockquote className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
          &ldquo;{review.comment}&rdquo;
        </blockquote>
      </div>

      <footer className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
        <span className="font-semibold text-[#101418]">{review.authorName}</span>
        {review.city && (
          <>
            <span aria-hidden="true">·</span>
            <span>{review.city}</span>
          </>
        )}
      </footer>
    </article>
  );
}
