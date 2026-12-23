import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PenSquare, X } from 'lucide-react';
import { INITIAL_REVIEWS, type CustomerReview } from '../data/reviews';
import { computeReviewStats, loadAllReviews, mergeReviews } from '../lib/reviews';
import { StarRatingDisplay } from './StarRating';
import { ReviewCard } from './ReviewCard';
import { ReviewForm } from './ReviewForm';

export function HomeReviewsSection() {
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let active = true;
    loadAllReviews().then((loaded) => {
      if (active) setReviews(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => computeReviewStats(reviews), [reviews]);

  // Show newest submitted reviews first plus a balanced selection of 5- and 4-star reviews
  const featuredReviews = useMemo(() => {
    const submitted = reviews.filter((r) => r.source === 'submitted');
    const seeded = reviews.filter((r) => r.source !== 'submitted');
    const picks: CustomerReview[] = [...submitted];
    const fourStar = seeded.find((r) => r.rating === 4);
    for (const r of seeded) {
      if (picks.length >= 6) break;
      if (picks.some((p) => p.id === r.id)) continue;
      if (picks.length === 4 && fourStar && !picks.some((p) => p.rating === 4)) {
        picks.push(fourStar);
        continue;
      }
      picks.push(r);
    }
    return picks.slice(0, 6);
  }, [reviews]);

  const handleReviewSubmitted = (newReview: CustomerReview) => {
    setReviews((prev) => mergeReviews([newReview], prev));
  };

  return (
    <section
      id="customer-reviews"
      className="py-16 lg:py-24 bg-[#F6F8FA] border-b border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              Customer Reviews · Brampton &amp; GTA Drivers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101418] leading-tight">
              WHAT OUR CUSTOMERS SAY.
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-[#101418] tabular-nums leading-none">
                {stats.average.toFixed(1)}
              </span>
              <StarRatingDisplay rating={stats.average} size="md" />
              <span className="text-sm text-[#475569] tabular-nums">
                Based on {stats.total} {stats.total === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowForm((open) => !open)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Close Review Form</span>
                </>
              ) : (
                <>
                  <PenSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Write a Review</span>
                </>
              )}
            </button>

            <Link
              to="/reviews/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded border border-slate-300 bg-white hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors duration-150 whitespace-nowrap"
            >
              <span>Read All {stats.total} Reviews</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {showForm && (
          <div className="max-w-3xl">
            <ReviewForm onSubmitted={handleReviewSubmitted} compact />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredReviews.map((review) => (
            <ReviewCard key={review.id} review={review} compact />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-200 text-sm text-[#475569]">
          <p>
            Have we helped with a breakdown, tyre puncture, or scheduled yard service?
          </p>
          <Link
            to="/reviews/#write-review"
            className="inline-flex items-center gap-1.5 font-bold text-[#8A6800] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Leave feedback on our Reviews page</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
