import { useEffect, useState, type FormEvent } from 'react';
import { Lock, RefreshCw, LogOut, AlertCircle, Trash2 } from 'lucide-react';
import { usePageSeo } from '../lib/seo';
import { StarRatingDisplay } from '../components/StarRating';

interface StoredEnquiry {
  id: string;
  referenceId: string;
  type: 'emergency' | 'maintenance' | 'fleet' | 'contact';
  status: 'new' | 'in_review' | 'scheduled' | 'completed';
  submittedAt: string;
  payload: Record<string, string | number | boolean | null>;
  hasPhoto: boolean;
  photoPreview: string | null;
}

interface StoredReview {
  id: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  serviceUsed: string;
  comment: string;
  createdAt: string;
  source: 'submitted';
}

export function DispatchPortalPage() {
  usePageSeo({
    title: 'Dispatch Requests Portal | SRSS Truck and Trailer INC',
    description: 'Internal SRSS Truck and Trailer INC dispatch request queue.',
    canonicalPath: '/dispatch/',
    noIndex: true,
  });

  const [authMode, setAuthMode] = useState<'loading' | 'unclaimed' | 'claimed' | 'env'>('loading');
  // Session token kept strictly in React state (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>([]);
  const [submittedReviews, setSubmittedReviews] = useState<StoredReview[]>([]);
  const [activeTab, setActiveTab] = useState<'enquiries' | 'reviews'>('enquiries');
  const [totalEvents, setTotalEvents] = useState(0);
  const [filterType, setFilterType] = useState<'all' | StoredEnquiry['type']>('all');
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/auth-status')
      .then((res) => res.json())
      .then((data: { mode?: 'unclaimed' | 'claimed' | 'env' }) => {
        setAuthMode(data.mode ?? 'claimed');
      })
      .catch(() => setAuthMode('claimed'));
  }, []);

  const fetchEnquiries = async (bearer: string) => {
    setLoadingList(true);
    setListError(null);
    try {
      const [enqRes, revRes] = await Promise.all([
        fetch('/api/admin/enquiries', {
          headers: { Authorization: `Bearer ${bearer}` },
        }),
        fetch('/api/admin/reviews', {
          headers: { Authorization: `Bearer ${bearer}` },
        }),
      ]);
      const data = (await enqRes.json()) as {
        enquiries?: StoredEnquiry[];
        analyticsSummary?: { totalEvents: number };
        error?: string;
      };
      if (enqRes.status === 401 || revRes.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      if (!enqRes.ok) {
        setListError(data.error || 'Could not load enquiries.');
        return;
      }
      setEnquiries(data.enquiries ?? []);
      setTotalEvents(data.analyticsSummary?.totalEvents ?? 0);
      if (revRes.ok) {
        const revData = (await revRes.json()) as { reviews?: StoredReview[] };
        setSubmittedReviews(revData.reviews ?? []);
      }
    } catch {
      setListError('Network error while fetching dispatch enquiries.');
    } finally {
      setLoadingList(false);
    }
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    const endpoint = authMode === 'unclaimed' ? '/api/admin/claim' : '/api/admin/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setPasscode('');
      if (authMode === 'unclaimed') setAuthMode('claimed');
      await fetchEnquiries(data.token);
    } catch {
      setAuthError('Unable to reach server for sign-in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: StoredEnquiry['status']) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    } catch {
      setListError('Failed to update enquiry status.');
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/reviews/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setSubmittedReviews((prev) => prev.filter((item) => item.id !== id));
      } else {
        setListError('Failed to remove review.');
      }
    } catch {
      setListError('Network error while removing review.');
    }
  };

  if (!token) {
    return (
      <section className="py-16 lg:py-24 bg-[#F6F8FA]">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 space-y-6 shadow-xs">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded bg-[#FFD21F] flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#101418]" aria-hidden="true" />
              </div>
              <h1 className="font-display text-3xl font-bold text-[#101418]">
                {authMode === 'unclaimed'
                  ? 'SET UP DISPATCH PORTAL PASSCODE'
                  : 'SRSS INC DISPATCH PORTAL SIGN-IN'}
              </h1>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {authMode === 'unclaimed'
                  ? 'First-run setup: create a secure dispatch passcode (minimum 8 characters) to review submitted emergency, maintenance, and fleet requests. You can also manage this via the ADMIN_PASSCODE secret.'
                  : 'Enter your dispatch passcode to view and manage live customer enquiries.'}
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded bg-red-50 border border-red-200 text-xs sm:text-sm text-red-900 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="admin-passcode" className="block text-xs font-semibold text-[#101418]">
                  {authMode === 'unclaimed' ? 'New Admin Passcode (min 8 chars)' : 'Admin Passcode'}
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  autoComplete="current-password"
                  required
                  minLength={authMode === 'unclaimed' ? 8 : 1}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading || authMode === 'loading'}
                className="w-full py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm"
              >
                {authLoading
                  ? 'VERIFYING...'
                  : authMode === 'unclaimed'
                    ? 'CLAIM DISPATCH PORTAL'
                    : 'SIGN IN'}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const visibleEnquiries =
    filterType === 'all' ? enquiries : enquiries.filter((item) => item.type === filterType);

  return (
    <section className="py-12 lg:py-16 bg-[#F6F8FA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-1">
            <h1 className="font-display text-4xl font-bold text-[#101418]">
              SRSS INC DISPATCH REQUEST QUEUE
            </h1>
            <p className="text-xs sm:text-sm text-[#475569] tabular-nums">
              {enquiries.length} recorded enquiries · {totalEvents} tracked conversion events
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchEnquiries(token)}
              disabled={loadingList}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded bg-white border border-slate-300 hover:border-[#101418] text-xs font-semibold text-[#101418]"
            >
              <RefreshCw className={`w-4 h-4 ${loadingList ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setToken(null)}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded bg-white border border-slate-300 hover:border-red-500 text-xs font-semibold text-[#475569] hover:text-red-700"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {listError && (
          <div className="p-4 rounded bg-red-50 border border-red-200 text-sm text-red-900">
            {listError}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="w-full sm:w-fit flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded">
            <button
              type="button"
              onClick={() => setActiveTab('enquiries')}
              className={`px-4 py-2.5 min-h-[44px] text-xs font-bold rounded transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                activeTab === 'enquiries'
                  ? 'bg-[#FFD21F] text-[#101418]'
                  : 'text-[#475569] hover:text-[#101418]'
              }`}
            >
              Enquiries ({enquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2.5 min-h-[44px] text-xs font-bold rounded transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                activeTab === 'reviews'
                  ? 'bg-[#FFD21F] text-[#101418]'
                  : 'text-[#475569] hover:text-[#101418]'
              }`}
            >
              Customer Reviews ({submittedReviews.length})
            </button>
          </div>

          {activeTab === 'enquiries' && (
            <div className="w-full sm:w-fit flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded overflow-x-auto no-scrollbar">
              {(['all', 'emergency', 'maintenance', 'fleet', 'contact'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterType(t)}
                  className={`px-3.5 py-2.5 min-h-[44px] text-xs font-bold rounded capitalize transition-colors whitespace-nowrap shrink-0 ${
                    filterType === t
                      ? 'bg-[#FFD21F] text-[#101418]'
                      : 'text-[#475569] hover:text-[#101418]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        {activeTab === 'reviews' ? (
          submittedReviews.length === 0 ? (
            <div className="p-8 sm:p-10 rounded bg-white border border-slate-200 text-center text-sm text-[#475569]">
              No customer-submitted reviews stored on the server yet. Submissions made through the Reviews page or Homepage will appear here for moderation.
            </div>
          ) : (
            <div className="space-y-4">
              {submittedReviews.map((review) => (
                <article
                  key={review.id}
                  className="p-4 sm:p-6 rounded bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
                      <StarRatingDisplay rating={review.rating} size="sm" />
                      <span className="font-semibold text-[#101418]">{review.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8A6800] font-semibold">{review.serviceUsed}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {new Date(review.createdAt).toLocaleString('en-CA')}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteReview(review.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded border border-slate-300 hover:border-red-500 text-xs font-semibold text-[#475569] hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">{review.comment}</p>
                </article>
              ))}
            </div>
          )
        ) : visibleEnquiries.length === 0 ? (
          <div className="p-8 sm:p-10 rounded bg-white border border-slate-200 text-center text-sm text-[#475569]">
            No enquiries recorded in this category yet. Submit a form on the Emergency, Maintenance, Fleet, or Contact pages to see live entries here.
          </div>
        ) : (
          <div className="space-y-4">
            {visibleEnquiries.map((item) => (
              <article
                key={item.id}
                className="p-4 sm:p-6 rounded bg-white border border-slate-200 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
                    <span className="font-mono text-[#8A6800] font-bold">
                      {item.referenceId}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase font-bold text-[#101418]">{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {new Date(item.submittedAt).toLocaleString('en-CA')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <label htmlFor={`status-${item.id}`} className="text-xs text-[#475569]">
                      Status:
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={item.status}
                      onChange={(e) =>
                        void handleStatusChange(
                          item.id,
                          e.target.value as StoredEnquiry['status']
                        )
                      }
                      className="px-3 py-2 min-h-[40px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-xs text-[#101418] font-medium focus:border-[#FFD21F] focus:outline-none"
                    >
                      <option value="new">New</option>
                      <option value="in_review">In Review</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
                  {Object.entries(item.payload).map(([key, val]) => {
                    if (val === null || val === '') return null;
                    return (
                      <div key={key} className="space-y-0.5">
                        <p className="text-[11px] text-[#475569] capitalize">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </p>
                        <p className="text-[#101418] font-medium break-words">{String(val)}</p>
                      </div>
                    );
                  })}
                </div>

                {item.photoPreview && (
                  <div className="pt-2">
                    <p className="text-xs text-[#475569] mb-2">Attached Photo:</p>
                    <img
                      src={item.photoPreview}
                      alt="Submitted roadside fault"
                      className="w-48 h-32 object-cover rounded border border-slate-200"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
