import { INITIAL_REVIEWS, type CustomerReview } from '../data/reviews';

const LOCAL_STORAGE_KEY = 'srss_customer_reviews_v1';

export interface ReviewStats {
  total: number;
  average: number;
  breakdown: Array<{
    stars: 5 | 4 | 3 | 2 | 1;
    count: number;
    percentage: number;
  }>;
}

export interface SubmitReviewInput {
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  serviceUsed: string;
  comment: string;
  formLoadedAt: number;
  companyWebsite?: string;
}

export interface SubmitReviewResult {
  review: CustomerReview;
  storageMode: 'server' | 'local';
}

function readLocalReviews(): CustomerReview[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomerReview =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as CustomerReview).id === 'string' &&
        typeof (item as CustomerReview).authorName === 'string' &&
        typeof (item as CustomerReview).comment === 'string' &&
        typeof (item as CustomerReview).rating === 'number' &&
        typeof (item as CustomerReview).serviceUsed === 'string' &&
        typeof (item as CustomerReview).createdAt === 'string'
    );
  } catch {
    return [];
  }
}

function writeLocalReviews(items: CustomerReview[]): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items.slice(0, 100)));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function mergeReviews(
  serverReviews: CustomerReview[],
  localReviews: CustomerReview[]
): CustomerReview[] {
  const byId = new Map<string, CustomerReview>();
  for (const item of INITIAL_REVIEWS) {
    byId.set(item.id, item);
  }
  for (const item of localReviews) {
    byId.set(item.id, item);
  }
  for (const item of serverReviews) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function loadAllReviews(): Promise<CustomerReview[]> {
  const localReviews = readLocalReviews();
  try {
    const res = await fetch('/api/reviews', {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      return mergeReviews([], localReviews);
    }
    const data = (await res.json()) as { reviews?: CustomerReview[] };
    const serverReviews = Array.isArray(data.reviews) ? data.reviews : [];
    return mergeReviews(serverReviews, localReviews);
  } catch {
    return mergeReviews([], localReviews);
  }
}

export async function submitCustomerReview(
  input: SubmitReviewInput
): Promise<SubmitReviewResult> {
  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (res.status === 400 || res.status === 429) {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(errData.error || 'Please check your review details and try again.');
    }

    if (res.ok) {
      const data = (await res.json()) as { review?: CustomerReview };
      if (data.review) {
        return { review: data.review, storageMode: 'server' };
      }
    }
  } catch (err) {
    if (
      err instanceof Error &&
      !err.message.includes('Failed to fetch') &&
      !err.message.includes('NetworkError') &&
      !err.message.includes('Load failed') &&
      err.name !== 'TypeError'
    ) {
      throw err;
    }
  }

  // Fallback for static-only hosts (e.g., Netlify Drop without Functions)
  const localReview: CustomerReview = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    authorName: input.authorName.trim(),
    rating: input.rating,
    serviceUsed: input.serviceUsed,
    comment: input.comment.trim(),
    createdAt: new Date().toISOString(),
    source: 'submitted',
  };
  const existing = readLocalReviews();
  writeLocalReviews([localReview, ...existing]);
  return { review: localReview, storageMode: 'local' };
}

export function computeReviewStats(reviews: CustomerReview[]): ReviewStats {
  const total = reviews.length;
  const counts: Record<1 | 2 | 3 | 4 | 5, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  for (const r of reviews) {
    const clamped = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    counts[clamped] += 1;
    sum += clamped;
  }

  const average = total > 0 ? Math.round((sum / total) * 10) / 10 : 0;
  const breakdown = ([5, 4, 3, 2, 1] as const).map((stars) => ({
    stars,
    count: counts[stars],
    percentage: total > 0 ? Math.round((counts[stars] / total) * 100) : 0,
  }));

  return { total, average, breakdown };
}

export function formatReviewDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
