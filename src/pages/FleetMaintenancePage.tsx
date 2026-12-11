import { useRef, useState, type FormEvent } from 'react';
import { Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function FleetMaintenancePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Fleet Services', path: '/fleet-truck-maintenance/' },
  ];

  usePageSeo({
    title: 'Mobile Fleet Maintenance Brampton | SRSS Truck and Trailer INC',
    description:
      'Mobile truck and trailer maintenance and on-site repair support for commercial fleets in Brampton and confirmed Greater Toronto Area locations. Request a fleet enquiry from SRSS Truck and Trailer INC.',
    canonicalPath: '/fleet-truck-maintenance/',
    breadcrumbs,
    serviceSchema: {
      name: 'Mobile Fleet Truck & Trailer Maintenance',
      description:
        'Commercial fleet mobile maintenance and on-site repair enquiry support based in Brampton, Ontario.',
      serviceType: 'Commercial Fleet Maintenance',
    },
  });

  const formLoadedAt = useRef(Date.now());
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [truckCount, setTruckCount] = useState('');
  const [trailerCount, setTrailerCount] = useState('');
  const [vehicleTypes, setVehicleTypes] = useState('');
  const [maintenanceRequirements, setMaintenanceRequirements] = useState('');
  const [preferredSchedule, setPreferredSchedule] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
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
          type: 'fleet',
          companyName,
          contactPerson,
          phone,
          email,
          truckCount,
          trailerCount,
          vehicleTypes,
          maintenanceRequirements,
          preferredSchedule,
          additionalInfo,
          companyWebsite,
          formLoadedAt: formLoadedAt.current,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!response.ok || !data.ok || !data.referenceId) {
        setError(
          data.error ||
            'Unable to submit fleet enquiry. Please call +1 438-225-4321 or +1 742-688-1287.'
        );
        return;
      }
      trackConversionEvent('fleet_enquiry_submit', companyName || 'fleet_enquiry');
      setReferenceId(data.referenceId);
    } catch {
      setError(
        'Network error while sending fleet enquiry. Please call +1 438-225-4321 or +1 742-688-1287.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Commercial Fleet Services · Brampton &amp; Confirmed GTA Locations
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
                MOBILE TRUCK AND TRAILER MAINTENANCE FOR FLEETS.
              </h1>
              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  Managing a commercial fleet requires reliable maintenance and timely repair support. SRSS Truck and Trailer INC provides mobile service support for fleet owners, transportation companies and commercial operators.
                </p>
                <p>
                  We welcome enquiries from businesses interested in arranging scheduled maintenance and mobile repair support for their vehicles. Contact us to discuss your fleet requirements and preferred service arrangements.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
                <a
                  href="#fleet-quote-form"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide"
                >
                  REQUEST A FLEET SERVICE QUOTE
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'fleet_hero_whatsapp')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <span>WhatsApp {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'fleet_hero_call_2')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[320px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={MEDIA.fleetYard.src}
                  alt={MEDIA.fleetYard.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackLabel="Commercial Fleet Maintenance Support"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fleet-quote-form" className="py-14 lg:py-20 bg-[#F6F8FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-5 sm:p-8 rounded bg-white border border-slate-200">
            <div className="space-y-2 pb-6 border-b border-slate-200">
              <h2 className="font-display text-3xl font-bold text-[#101418]">
                COMMERCIAL FLEET ENQUIRY FORM
              </h2>
              <p className="text-sm text-[#475569]">
                Tell us about your tractors, trailers, and preferred maintenance schedule. Service arrangements are discussed directly based on your operational needs.
              </p>
            </div>

            {referenceId ? (
              <div className="py-8 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#101418]">
                      FLEET ENQUIRY SUBMITTED
                    </h3>
                    <p className="text-sm text-[#475569]">
                      Reference ID:{' '}
                      <span className="font-mono text-[#8A6800] font-bold">{referenceId}</span>
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Thank you for contacting SRSS Truck and Trailer INC. Your fleet enquiry has been saved and our team will follow up to discuss your vehicles and schedule. To speak directly, call{' '}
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
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReferenceId(null);
                    setMaintenanceRequirements('');
                    setAdditionalInfo('');
                    formLoadedAt.current = Date.now();
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 min-h-[44px] rounded border border-slate-300 hover:border-[#101418] text-sm font-semibold text-[#101418]"
                >
                  Submit Another Fleet Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="fl-website">Website</label>
                  <input
                    id="fl-website"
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
                    <label htmlFor="fl-company" className="block text-xs font-semibold text-[#101418]">
                      Company Name *
                    </label>
                    <input
                      id="fl-company"
                      type="text"
                      autoComplete="organization"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fl-contact" className="block text-xs font-semibold text-[#101418]">
                      Contact Person *
                    </label>
                    <input
                      id="fl-contact"
                      type="text"
                      autoComplete="name"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fl-phone" className="block text-xs font-semibold text-[#101418]">
                      Phone Number *
                    </label>
                    <input
                      id="fl-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fl-email" className="block text-xs font-semibold text-[#101418]">
                      Email Address *
                    </label>
                    <input
                      id="fl-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="fl-trucks" className="block text-xs font-semibold text-[#101418]">
                      Number of Trucks
                    </label>
                    <input
                      id="fl-trucks"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={9999}
                      value={truckCount}
                      onChange={(e) => setTruckCount(e.target.value)}
                      placeholder="e.g., 12"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] tabular-nums focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fl-trailers" className="block text-xs font-semibold text-[#101418]">
                      Number of Trailers
                    </label>
                    <input
                      id="fl-trailers"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={9999}
                      value={trailerCount}
                      onChange={(e) => setTrailerCount(e.target.value)}
                      placeholder="e.g., 20"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] tabular-nums focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fl-schedule" className="block text-xs font-semibold text-[#101418]">
                      Preferred Schedule
                    </label>
                    <input
                      id="fl-schedule"
                      type="text"
                      value={preferredSchedule}
                      onChange={(e) => setPreferredSchedule(e.target.value)}
                      placeholder="e.g., Weekends / Bi-weekly"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fl-types" className="block text-xs font-semibold text-[#101418]">
                    Vehicle Types
                  </label>
                  <input
                    id="fl-types"
                    type="text"
                    value={vehicleTypes}
                    onChange={(e) => setVehicleTypes(e.target.value)}
                    placeholder="e.g., Freightliner / Volvo highway tractors, 53' dry vans, reefer trailers"
                    className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fl-requirements" className="block text-xs font-semibold text-[#101418]">
                    Maintenance Requirements *
                  </label>
                  <textarea
                    id="fl-requirements"
                    rows={4}
                    required
                    value={maintenanceRequirements}
                    onChange={(e) => setMaintenanceRequirements(e.target.value)}
                    placeholder="Outline your scheduled mobile maintenance, tyre puncture support, trailer inspection, brake/air system, or emergency support needs..."
                    className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="fl-additional" className="block text-xs font-semibold text-[#101418]">
                    Additional Information (Yard Location, Operating Hours, Notes)
                  </label>
                  <textarea
                    id="fl-additional"
                    rows={3}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-6 py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm tracking-wide transition-colors"
                >
                  {submitting ? 'SUBMITTING FLEET ENQUIRY...' : 'REQUEST A FLEET SERVICE QUOTE'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
