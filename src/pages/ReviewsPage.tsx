import { useEffect, useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { INITIAL_REVIEWS, REVIEW_SERVICES, type CustomerReview } from '../data/reviews';
import { computeReviewStats, loadAllReviews, mergeReviews } from '../lib/reviews';
import { usePageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { StarRatingDisplay } from '../components/StarRating';
import { ReviewCard } from '../components/ReviewCard';
import { ReviewForm } from '../components/ReviewForm';
import { ConversionBanner } from '../components/ConversionBanner';

type StarFilter = 'all' | '5' | '4' | '3_or_less';
type SortMode = 'newest' | 'highest' | 'lowest';

const INITIAL_VISIBLE = 9;

export function ReviewsPage() {
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [loading, setLoading] = useState(true);
  const [starFilter, setStarFilter] = useState<StarFilter>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);

  usePageSeo({
    title: 'Customer Reviews | SRSS Truck and Trailer INC Brampton',
    description:
      'Read customer reviews from Brampton and GTA commercial truck drivers, owner-operators, and fleet managers, and share your own experience with SRSS Truck and Trailer INC.',
    canonicalPath: '/reviews/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Customer Reviews', path: '/reviews/' },
    ],
  });

  useEffect(() => {
    let active = true;
    loadAllReviews()
      .then((loaded) => {
        if (active) setReviews(loaded);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => computeReviewStats(reviews), [reviews]);

  const filteredAndSorted = useMemo(() => {
    const filtered = reviews.filter((r) => {
      if (starFilter === '5' && r.rating !== 5) return false;
      if (starFilter === '4' && r.rating !== 4) return false;
      if (starFilter === '3_or_less' && r.rating > 3) return false;
      if (serviceFilter !== 'all' && r.serviceUsed !== serviceFilter) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'highest') {
        if (b.rating !== a.rating) return b.rating - a.rating;
      } else if (sortMode === 'lowest') {
        if (a.rating !== b.rating) return a.rating - b.rating;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [reviews, starFilter, serviceFilter, sortMode]);

  const visibleReviews = filteredAndSorted.slice(0, visibleCount);
  const hasMore = filteredAndSorted.length > visibleCount;

  const handleReviewSubmitted = (newReview: CustomerReview) => {
    setReviews((prev) => mergeReviews([newReview], prev));
    setStarFilter('all');
    setServiceFilter('all');
    setSortMode('newest');
    setVisibleCount((prev) => Math.max(prev, INITIAL_VISIBLE));
  };

  const resetFilters = () => {
    setStarFilter('all');
    setServiceFilter('all');
    setSortMode('newest');
  };

  return (
    <div>
      {/* Header & Live Rating Summary */}
      <section className="bg-white border-b border-slate-200 py-10 sm:py-14 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Customer Reviews', path: '/reviews/' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Driver &amp; Fleet Feedback · Brampton &amp; GTA
              </p>
              <h1 className="font-display font-bold text-[#101418] leading-[1.04] tracking-tight text-[clamp(2.25rem,5vw,3.75rem)]">
                CUSTOMER REVIEWS.
              </h1>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                Feedback from independent drivers, owner-operators, and fleet managers using SRSS Truck and Trailer INC for 24/7 emergency roadside repairs, tyre puncture service, and scheduled mobile maintenance.
              </p>
              <div className="pt-2">
                <a
                  href="#write-review"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Write a Review</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Rating Summary & Breakdown */}
            <div className="lg:col-span-5 p-6 sm:p-7 rounded-md bg-[#F6F8FA] border border-slate-200 space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-4xl sm:text-5xl font-bold text-[#101418] tabular-nums leading-none">
                      {stats.average.toFixed(1)}
                    </span>
                    <span className="font-mono text-sm text-[#475569] tabular-nums">/ 5.0</span>
                  </div>
                  <StarRatingDisplay rating={stats.average} size="md" />
                </div>
                <div className="text-right space-y-0.5">
                  <p className="font-mono text-2xl font-bold text-[#101418] tabular-nums">
                    {stats.total}
                  </p>
                  <p className="text-xs text-[#475569]">
                    Total {stats.total === 1 ? 'review' : 'reviews'}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5" aria-label="Rating breakdown">
                {stats.breakdown.map((row) => {
                  const isActive =
                    (row.stars === 5 && starFilter === '5') ||
                    (row.stars === 4 && starFilter === '4');
                  const isClickable = row.stars === 5 || row.stars === 4;
                  const inner = (
                    <>
                      <span className="w-14 text-xs font-semibold text-[#101418] text-left tabular-nums shrink-0">
                        {row.stars} {row.stars === 1 ? 'star' : 'stars'}
                      </span>
                      <div className="flex-1 h-2.5 rounded-sm bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-[#FFD21F] transition-transform duration-200 origin-left"
                          style={{ width: `${row.percentage}%` }}
                        />
                      </div>
                      <span className="w-10 text-xs text-[#475569] text-right font-mono tabular-nums shrink-0">
                        {row.count}
                      </span>
                    </>
                  );

                  if (!isClickable) {
                    return (
                      <div key={row.stars} className="flex items-center gap-3 py-0.5">
                        {inner}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={row.stars}
                      type="button"
                      onClick={() =>
                        setStarFilter(
                          isActive ? 'all' : row.stars === 5 ? '5' : '4'
                        )
                      }
                      aria-pressed={isActive}
                      className={`w-full flex items-center gap-3 py-1 px-1.5 -mx-1.5 rounded transition-colors cursor-pointer ${
                        isActive ? 'bg-[#FFFDF2] ring-1 ring-[#FFD21F]' : 'hover:bg-white'
                      }`}
                    >
                      {inner}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Reviews Grid */}
      <section className="py-12 sm:py-16 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Star filter segmented control */}
            <div
              role="group"
              aria-label="Filter reviews by rating"
              className="w-full lg:w-auto flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded overflow-x-auto no-scrollbar"
            >
              {(
                [
                  { key: 'all', label: `All (${stats.total})` },
                  { key: '5', label: '5 Stars' },
                  { key: '4', label: '4 Stars' },
                  { key: '3_or_less', label: '3 Stars & Under' },
                ] as const
              ).map((tab) => {
                const active = starFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setStarFilter(tab.key);
                      setVisibleCount(INITIAL_VISIBLE);
                    }}
                    className={`px-3.5 py-2.5 min-h-[44px] text-xs font-bold rounded transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                      active
                        ? 'bg-[#FFD21F] text-[#101418]'
                        : 'text-[#475569] hover:text-[#101418]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto">
              <div className="flex flex-col gap-1">
                <label htmlFor="reviews-service-filter" className="sr-only">
                  Filter by service
                </label>
                <select
                  id="reviews-service-filter"
                  value={serviceFilter}
                  onChange={(e) => {
                    setServiceFilter(e.target.value);
                    setVisibleCount(INITIAL_VISIBLE);
                  }}
                  className="px-3.5 py-2.5 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-xs font-medium text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                >
                  <option value="all">All Services</option>
                  {REVIEW_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="reviews-sort" className="sr-only">
                  Sort reviews
                </label>
                <select
                  id="reviews-sort"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="px-3.5 py-2.5 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-xs font-medium text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                >
                  <option value="newest">Sort: Newest First</option>
                  <option value="highest">Sort: Highest Rated</option>
                  <option value="lowest">Sort: Lowest Rated</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 text-xs text-[#475569]">
            <p className="tabular-nums">
              {loading
                ? 'Refreshing latest reviews...'
                : `Showing ${visibleReviews.length} of ${filteredAndSorted.length} matching ${
                    filteredAndSorted.length === 1 ? 'review' : 'reviews'
                  }`}
            </p>
            {(starFilter !== 'all' || serviceFilter !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-bold text-[#8A6800] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {visibleReviews.length === 0 ? (
            <div className="p-8 sm:p-10 rounded-md bg-white border border-slate-200 text-center space-y-3">
              <p className="text-sm sm:text-base font-semibold text-[#101418]">
                No reviews match the selected filters.
              </p>
              <p className="text-xs sm:text-sm text-[#475569]">
                Try resetting the rating or service filter, or be the first to share a review for this service.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded border border-slate-300 hover:border-[#101418] text-xs font-bold text-[#101418] cursor-pointer"
              >
                Show All Reviews
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount(filteredAndSorted.length)}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 min-h-[48px] rounded border border-slate-300 bg-white hover:border-[#101418] text-sm font-bold text-[#101418] transition-colors cursor-pointer tabular-nums"
              >
                Show All {filteredAndSorted.length} Reviews
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Review Submission Form */}
      <section id="write-review" className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              Share Your Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418]">
              USED OUR MOBILE SERVICE? LEAVE A REVIEW.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Your feedback helps fellow Brampton and GTA commercial drivers know what to expect when calling SRSS Truck and Trailer INC.
            </p>
          </div>

          <ReviewForm onSubmitted={handleReviewSubmitted} />
        </div>
      </section>

      <ConversionBanner trackingLabel="reviews_bottom_cta" />
    </div>
  );
}
