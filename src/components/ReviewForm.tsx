import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { REVIEW_SERVICES, type CustomerReview } from '../data/reviews';
import { submitCustomerReview } from '../lib/reviews';
import { trackConversionEvent } from '../lib/analytics';
import { StarRatingInput } from './StarRating';

interface ReviewFormProps {
  onSubmitted: (review: CustomerReview, storageMode: 'server' | 'local') => void;
  defaultService?: string;
  compact?: boolean;
}

export function ReviewForm({
  onSubmitted,
  defaultService = '',
  compact = false,
}: ReviewFormProps) {
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now());
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [serviceUsed, setServiceUsed] = useState(
    REVIEW_SERVICES.includes(defaultService) ? defaultService : REVIEW_SERVICES[0]
  );
  const [comment, setComment] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedReview, setSubmittedReview] = useState<CustomerReview | null>(null);

  const handleReset = () => {
    setAuthorName('');
    setRating(5);
    setServiceUsed(REVIEW_SERVICES.includes(defaultService) ? defaultService : REVIEW_SERVICES[0]);
    setComment('');
    setCompanyWebsite('');
    setError(null);
    setSubmittedReview(null);
    setFormLoadedAt(Date.now());
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = authorName.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (trimmedComment.length < 10) {
      setError('Please share a brief comment about your experience (at least 10 characters).');
      return;
    }
    if (!REVIEW_SERVICES.includes(serviceUsed)) {
      setError('Please select the service you used.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitCustomerReview({
        authorName: trimmedName,
        rating,
        serviceUsed,
        comment: trimmedComment,
        formLoadedAt,
        companyWebsite,
      });
      trackConversionEvent('review_submitted', serviceUsed);
      setSubmittedReview(result.review);
      onSubmitted(result.review, result.storageMode);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your review right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedReview) {
    return (
      <div
        role="status"
        className={`rounded-md bg-[#FFFDF2] border border-[#FFD21F] ${
          compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
        } space-y-4`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="font-display text-2xl font-bold text-[#101418]">
              Thank you for your review, {submittedReview.authorName}.
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Your {submittedReview.rating}-star feedback for {submittedReview.serviceUsed} has been posted and added to the customer reviews list above.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded border border-slate-300 bg-white hover:border-[#101418] text-xs sm:text-sm font-semibold text-[#101418] transition-colors cursor-pointer"
        >
          Write Another Review
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-md bg-white border border-slate-200 ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      } space-y-5`}
    >
      <div className="space-y-1">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#101418]">
          Write a Review
        </h3>
        <p className="text-xs sm:text-sm text-[#475569]">
          Share your experience with SRSS Truck and Trailer INC to help other drivers and fleet managers.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded bg-red-50 border border-red-200 text-xs sm:text-sm text-red-900 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* Hidden honeypot field for spam filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="review-company-website">Company Website</label>
        <input
          id="review-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="review-author-name" className="block text-xs font-semibold text-[#101418]">
            Your Name <span className="text-[#8A6800]">*</span>
          </label>
          <input
            id="review-author-name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="e.g. Gurpreet Singh"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-slate-400 focus:border-[#FFD21F] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="review-service-used" className="block text-xs font-semibold text-[#101418]">
            Service Used <span className="text-[#8A6800]">*</span>
          </label>
          <select
            id="review-service-used"
            value={serviceUsed}
            onChange={(e) => setServiceUsed(e.target.value)}
            className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
          >
            {REVIEW_SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="review-rating" className="block text-xs font-semibold text-[#101418]">
          Your Rating <span className="text-[#8A6800]">*</span>
        </label>
        <StarRatingInput id="review-rating" value={rating} onChange={setRating} />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="review-comment" className="block text-xs font-semibold text-[#101418]">
            Your Comment <span className="text-[#8A6800]">*</span>
          </label>
          <span className="text-xs text-[#475569] tabular-nums">
            {comment.length}/1000
          </span>
        </div>
        <textarea
          id="review-comment"
          required
          rows={4}
          maxLength={1000}
          placeholder="Tell other drivers what needed repair and how the mobile service went..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-slate-400 focus:border-[#FFD21F] focus:bg-white focus:outline-none resize-y"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-[#475569]">
          Reviews are shown immediately for other GTA commercial drivers.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap cursor-pointer"
        >
          {submitting ? 'Submitting Review...' : 'Submit Review'}
        </button>
      </div>
    </form>
  );
}
