import { useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Clock, ArrowRight, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LocationMap } from '../components/LocationMap';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || 'Heavy-Duty Truck Repair';

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ];

  usePageSeo({
    title: 'Contact SRSS Truck and Trailer INC | 156 Mill St S, Brampton',
    description:
      'Contact SRSS Truck and Trailer INC at 156 Mill St S, Brampton, Ontario 24/7 at +1 438-225-4321 or +1 742-688-1287 for emergency roadside repair, tyre puncture repair, scheduled maintenance, or fleet enquiries.',
    canonicalPath: '/contact/',
    breadcrumbs,
  });

  const formLoadedAt = useRef(Date.now());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(initialService);
  const [location, setLocation] = useState('');
  const [vehicleDetails, setVehicleDetails] = useState('');
  const [preferredDateTime, setPreferredDateTime] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name,
          phone,
          email,
          serviceRequired,
          location,
          vehicleDetails,
          preferredDateTime,
          message,
          companyWebsite,
          formLoadedAt: formLoadedAt.current,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!response.ok || !data.ok || !data.referenceId) {
        setError(
          data.error ||
            'Unable to send your message. Please call +1 438-225-4321 or +1 742-688-1287 directly.'
        );
        return;
      }
      trackConversionEvent('contact_form_submit', serviceRequired);
      setReferenceId(data.referenceId);
    } catch {
      setError(
        'Network error while sending your enquiry. Please call +1 438-225-4321 or +1 742-688-1287.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              24 Hours a Day, 7 Days a Week · {BUSINESS.fullAddress}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
              CONTACT SRSS TRUCK AND TRAILER INC.
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Reach our mobile truck and trailer service lines directly at any hour or choose the right enquiry pathway below.
            </p>
          </div>

          {/* Three Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/emergency-truck-repair-brampton/"
              className="p-6 rounded bg-[#FFFBEB] border border-[#FDE047] hover:border-[#101418] transition-colors flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#8A6800]">01.</span>
                <h2 className="font-display text-2xl font-bold text-[#101418] group-hover:text-[#8A6800]">
                  Emergency Repair Request
                </h2>
                <p className="text-sm text-[#475569]">
                  Stopped roadside or at a dock right now? Submit location, urgency, and an optional photo.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101418]">
                <span>Open Emergency Form</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/scheduled-truck-maintenance/"
              className="p-6 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] transition-colors flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#8A6800]">02.</span>
                <h2 className="font-display text-2xl font-bold text-[#101418] group-hover:text-[#8A6800]">
                  Scheduled Maintenance Booking
                </h2>
                <p className="text-sm text-[#475569]">
                  Book a planned on-site yard appointment for preventive checks or non-urgent repairs.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101418] group-hover:text-[#8A6800]">
                <span>Book Maintenance</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/fleet-truck-maintenance/"
              className="p-6 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] transition-colors flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#8A6800]">03.</span>
                <h2 className="font-display text-2xl font-bold text-[#101418] group-hover:text-[#8A6800]">
                  Fleet Maintenance Enquiry
                </h2>
                <p className="text-sm text-[#475569]">
                  Managing multiple commercial tractors or trailers? Share your fleet details for service discussion.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101418] group-hover:text-[#8A6800]">
                <span>Fleet Enquiry Form</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-6">
            <div className="p-5 sm:p-8 rounded bg-white border border-slate-200 space-y-6">
              <h2 className="font-display text-3xl font-bold text-[#101418]">
                VERIFIED BUSINESS DETAILS
              </h2>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs text-[#475569]">Business Name</p>
                  <p className="text-[#101418] font-bold mt-0.5">{BUSINESS.name}</p>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6800] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#475569]">Address</p>
                    <p className="text-[#101418] font-semibold mt-0.5">{BUSINESS.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8A6800] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-xs text-[#475569]">24/7 Telephone Lines</p>
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversionEvent('phone_number_click', 'contact_details_whatsapp')}
                      className="font-mono text-sm sm:text-base font-bold text-[#101418] hover:text-[#8A6800] inline-flex items-center gap-1.5 py-0.5 tabular-nums"
                    >
                      <MessageCircle className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                      <span>{BUSINESS.phoneDisplay} (WhatsApp)</span>
                    </a>
                    <a
                      href={BUSINESS.secondaryPhoneHref}
                      onClick={() => trackConversionEvent('phone_number_click', 'contact_details_phone_2')}
                      className="font-mono text-sm sm:text-base font-bold text-[#101418] hover:text-[#8A6800] block py-0.5 tabular-nums"
                    >
                      {BUSINESS.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8A6800] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#475569]">Availability</p>
                    <p className="text-[#101418] font-semibold mt-0.5">{BUSINESS.availability}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'contact_sidebar_whatsapp')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WHATSAPP · {BUSINESS.phoneShort}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'contact_sidebar_cta_2')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="p-5 sm:p-8 rounded bg-white border border-slate-200">
              <div className="space-y-2 pb-6 border-b border-slate-200">
                <h2 className="font-display text-3xl font-bold text-[#101418]">
                  GENERAL SERVICE &amp; BOOKING ENQUIRY
                </h2>
                <p className="text-sm text-[#475569]">
                  Complete the fields below to send a verified enquiry directly to our backend dispatch queue.
                </p>
              </div>

              {referenceId ? (
                <div className="py-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#101418]">
                        ENQUIRY RECEIVED
                      </h3>
                      <p className="text-sm text-[#475569]">
                        Reference ID:{' '}
                        <span className="font-mono text-[#8A6800] font-bold">{referenceId}</span>
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Your message has been logged with SRSS Truck and Trailer INC. For immediate assistance, call{' '}
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#101418] font-bold hover:text-[#8A6800] tabular-nums"
                    >
                      {BUSINESS.phoneDisplay} (WhatsApp)
                    </a>{' '}
                    or{' '}
                    <a href={BUSINESS.secondaryPhoneHref} className="text-[#101418] font-bold hover:text-[#8A6800] tabular-nums">
                      {BUSINESS.secondaryPhoneDisplay}
                    </a>{' '}
                    and quote your reference ID.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceId(null);
                      setMessage('');
                      formLoadedAt.current = Date.now();
                    }}
                    className="px-4 py-2.5 rounded border border-slate-300 hover:border-[#101418] text-sm font-semibold text-[#101418]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="ct-website">Website</label>
                    <input
                      id="ct-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-4 rounded bg-red-50 border border-red-200 text-sm text-red-900 flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="ct-name" className="block text-xs font-semibold text-[#101418]">
                        Name *
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="ct-phone" className="block text-xs font-semibold text-[#101418]">
                        Phone *
                      </label>
                      <input
                        id="ct-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="ct-email" className="block text-xs font-semibold text-[#101418]">
                        Email
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="ct-service" className="block text-xs font-semibold text-[#101418]">
                        Service Required
                      </label>
                      <select
                        id="ct-service"
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      >
                        <option value="Emergency Roadside Repair">Emergency Roadside Repair</option>
                        <option value="Scheduled Mobile Maintenance">Scheduled Mobile Maintenance</option>
                        <option value="Fleet Maintenance Enquiry">Fleet Maintenance Enquiry</option>
                        {SERVICES.map((s) => (
                          <option key={s.slug} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="ct-location" className="block text-xs font-semibold text-[#101418]">
                        Current Vehicle Location
                      </label>
                      <input
                        id="ct-location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Brampton or surrounding GTA location"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="ct-datetime" className="block text-xs font-semibold text-[#101418]">
                        Preferred Date and Time
                      </label>
                      <input
                        id="ct-datetime"
                        type="text"
                        value={preferredDateTime}
                        onChange={(e) => setPreferredDateTime(e.target.value)}
                        placeholder="e.g., Immediate / Tomorrow morning"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="ct-vehicle" className="block text-xs font-semibold text-[#101418]">
                      Vehicle Details
                    </label>
                    <input
                      id="ct-vehicle"
                      type="text"
                      value={vehicleDetails}
                      onChange={(e) => setVehicleDetails(e.target.value)}
                      placeholder="Truck make, model, engine, and/or trailer type"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="ct-message" className="block text-xs font-semibold text-[#101418]">
                      Message *
                    </label>
                    <textarea
                      id="ct-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the repair or maintenance support you require..."
                      className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-6 py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm tracking-wide transition-colors"
                  >
                    {submitting ? 'SENDING ENQUIRY...' : 'SEND SERVICE ENQUIRY'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* LAST SECTION: GOOGLE MAPS LOCATION FOR 156 MILL ST S, BRAMPTON */}
      <section id="location-map" className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Our Brampton Location · Google Maps
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418]">
                FIND US AT 156 MILL ST S, BRAMPTON.
              </h2>
              <p className="text-sm text-[#475569]">
                {BUSINESS.name} — {BUSINESS.fullAddress}. Mobile dispatch available 24/7.
              </p>
            </div>
            <a
              href={BUSINESS.googleMapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Directions in Google Maps</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <LocationMap />
        </div>
      </section>
    </div>
  );
}
