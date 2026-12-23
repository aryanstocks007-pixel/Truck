import { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingDisplayProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
} as const;

export function StarRatingDisplay({ rating, size = 'sm' }: StarRatingDisplayProps) {
  const rounded = Math.round(rating * 2) / 2;
  const fullCount = Math.floor(rounded);
  const iconClass = SIZE_CLASSES[size];

  return (
    <div
      className="inline-flex items-center gap-0.5 shrink-0"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= fullCount || (star === fullCount + 1 && rounded - fullCount >= 0.5);
        return (
          <Star
            key={star}
            aria-hidden="true"
            className={`${iconClass} ${
              filled
                ? 'fill-[#FFD21F] text-[#B88C00]'
                : 'fill-slate-100 text-slate-300'
            }`}
          />
        );
      })}
    </div>
  );
}

interface StarRatingInputProps {
  value: 1 | 2 | 3 | 4 | 5;
  onChange: (value: 1 | 2 | 3 | 4 | 5) => void;
  id?: string;
}

const RATING_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

export function StarRatingInput({ value, onChange, id = 'review-rating' }: StarRatingInputProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? value;

  return (
    <div className="space-y-1.5">
      <div
        id={id}
        role="radiogroup"
        aria-label="Star rating"
        className="flex flex-wrap items-center gap-1"
      >
        {([1, 2, 3, 4, 5] as const).map((star) => {
          const active = star <= displayValue;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} ${star === 1 ? 'star' : 'stars'} — ${RATING_LABELS[star]}`}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(star)}
              onBlur={() => setHovered(null)}
              onClick={() => onChange(star)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  const next = Math.min(5, value + 1) as 1 | 2 | 3 | 4 | 5;
                  onChange(next);
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  const prev = Math.max(1, value - 1) as 1 | 2 | 3 | 4 | 5;
                  onChange(prev);
                }
              }}
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-transparent hover:bg-[#FFFDF2] focus-visible:border-[#101418] transition-colors duration-150 cursor-pointer"
            >
              <Star
                aria-hidden="true"
                className={`w-7 h-7 transition-transform duration-150 ${
                  active
                    ? 'fill-[#FFD21F] text-[#B88C00] scale-105'
                    : 'fill-slate-100 text-slate-300'
                }`}
              />
            </button>
          );
        })}
        <span className="ml-2 text-xs sm:text-sm font-semibold text-[#101418] tabular-nums">
          {displayValue}/5 · {RATING_LABELS[displayValue as 1 | 2 | 3 | 4 | 5]}
        </span>
      </div>
    </div>
  );
}
