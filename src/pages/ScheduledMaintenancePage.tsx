import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Phone, MessageCircle, AlertCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { SERVICES } from '../data/services';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

const CAPABILITIES = [
  {
    title: 'Preventive Maintenance Enquiries',
    detail: 'Plan routine mobile yard checks to address wear items before they interrupt scheduled routes.',
  },
  {
    title: 'Scheduled Mechanical Repairs',
    detail: 'Book on-site heavy-duty mechanical repair visits at your yard when a truck is between loads.',
  },
  {
    title: 'Battery and Electrical Checks',
    detail: 'Proactive battery bank testing, charging checks, and tractor/trailer lighting inspections.',
  },
  {
    title: 'Brake-Related Service Enquiries',
    detail: 'Scheduled brake, drum, chamber, and wheel-end inspection enquiries at customer yards.',
  },
  {
    title: 'Air System Inspection Enquiries',
    detail: 'Locate small air leaks, worn hoses, and suspension air valve issues before cold-weather failures.',
  },
  {
    title: 'Tyre & Trailer Maintenance',
    detail: 'Coordinate scheduled on-site checks, tyre puncture repairs, and inspections for tractors and trailers.',
  },
  {
    title: 'Convenient Appointment Booking',
    detail: 'Choose preferred dates and yard windows that reduce unnecessary workshop visits and driver downtime.',
  },
];

export function ScheduledMaintenancePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Scheduled Maintenance', path: '/scheduled-truck-maintenance/' },
  ];

  usePageSeo({
    title: 'Scheduled Mobile Truck Maintenance Brampton | SRSS Truck and Trailer INC',
    description:
      'Book scheduled mobile truck and trailer maintenance at your yard or operating location in Brampton, Ontario with SRSS Truck and Trailer INC.',
    canonicalPath: '/scheduled-truck-maintenance/',
    breadcrumbs,
    serviceSchema: {
      name: 'Scheduled Mobile Truck & Trailer Maintenance',
      description:
        'Planned on-site mobile maintenance appointments for commercial trucks and trailers in Brampton, Ontario.',
      serviceType: 'Scheduled Preventive Maintenance',
    },
  });

  const formLoadedAt = useRef(Date.now());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [serviceRequired, setServiceRequired] = useState('General Truck Maintenance');
  const [vehicleDetails, setVehicleDetails] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8:00 AM – 12:00 PM)');
  const [notes, setNotes] = useState('');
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
          type: 'maintenance',
          name,
          phone,
          email,
          location,
          serviceRequired,
          vehicleDetails,
          preferredDate,
          preferredTime,
          notes,
          companyWebsite,
          formLoadedAt: formLoadedAt.current,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!response.ok || !data.ok || !data.referenceId) {
        setError(
          data.error ||
            'Unable to submit booking request. Please call +1 438-225-4321 or +1 742-688-1287.'
        );
        return;
      }
      trackConversionEvent('scheduled_maintenance_submit', serviceRequired);
      setReferenceId(data.referenceId);
    } catch {
      setError(
        'Network error while submitting appointment request. Please call +1 438-225-4321 or +1 742-688-1287.'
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
                Scheduled Mobile Maintenance · {BUSINESS.locationDisplay}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
                CONVENIENT MOBILE TRUCK MAINTENANCE AT YOUR LOCATION.
              </h1>
              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  Regular maintenance is essential for commercial trucks and trailers. SRSS Truck and Trailer INC provides scheduled mobile maintenance and repair appointments to help commercial vehicle operators maintain their vehicles conveniently.
                </p>
                <p>
                  Instead of arranging every maintenance visit around a repair-shop schedule, request an on-site service appointment. Our mobile service model is designed to make truck maintenance more convenient for owner-operators and fleet managers.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
                <a
                  href="#book-maintenance"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide"
                >
                  BOOK YOUR SERVICE APPOINTMENT
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'maintenance_hero_whatsapp')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <span>WhatsApp {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'maintenance_hero_call_2')}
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
                  src={MEDIA.scheduledDivision.src}
                  alt={MEDIA.scheduledDivision.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackLabel="Scheduled Mobile Truck Maintenance"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418]">
              SCHEDULED ON-SITE CAPABILITIES
            </h2>
            <p className="text-sm text-[#475569]">
              Available maintenance work depends on site safety, parts availability, and technician assessment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.title}
                className="p-6 rounded bg-white border border-slate-200 space-y-2"
              >
                <span className="font-mono text-xs font-bold text-[#8A6800] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-2xl font-bold text-[#101418]">{cap.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book-maintenance" className="py-14 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-5 sm:p-8 rounded bg-[#F6F8FA] border border-slate-200">
            <div className="space-y-2 pb-6 border-b border-slate-200">
              <h2 className="font-display text-3xl font-bold text-[#101418]">
                BOOK YOUR SERVICE APPOINTMENT
              </h2>
              <p className="text-sm text-[#475569]">
                Request an on-site mobile maintenance date and time at your Brampton or GTA yard.
              </p>
            </div>

            {referenceId ? (
              <div className="py-8 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#101418]">
                      APPOINTMENT REQUEST RECEIVED
                    </h3>
                    <p className="text-sm text-[#475569]">
                      Reference ID:{' '}
                      <span className="font-mono text-[#8A6800] font-bold">{referenceId}</span>
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Thank you. Our team has recorded your scheduled maintenance enquiry and will contact you to confirm appointment availability. You may also call{' '}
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
                  directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReferenceId(null);
                    setNotes('');
                    formLoadedAt.current = Date.now();
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 min-h-[44px] rounded border border-slate-300 bg-white hover:border-[#101418] text-sm font-semibold text-[#101418]"
                >
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="sm-website">Website</label>
                  <input
                    id="sm-website"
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
                    <label htmlFor="sm-name" className="block text-xs font-semibold text-[#101418]">
                      Full Name *
                    </label>
                    <input
                      id="sm-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="sm-phone" className="block text-xs font-semibold text-[#101418]">
                      Phone Number *
                    </label>
                    <input
                      id="sm-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="sm-email" className="block text-xs font-semibold text-[#101418]">
                      Email Address (Optional)
                    </label>
                    <input
                      id="sm-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="sm-service" className="block text-xs font-semibold text-[#101418]">
                      Maintenance Service Needed
                    </label>
                    <select
                      id="sm-service"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                    >
                      <option value="General Truck Maintenance">General Truck Maintenance</option>
                      <option value="Preventive Maintenance Check">Preventive Maintenance Check</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="sm-location" className="block text-xs font-semibold text-[#101418]">
                    Yard or Service Location *
                  </label>
                  <input
                    id="sm-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Commercial yard on Airport Rd, Brampton, ON"
                    className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="sm-vehicle" className="block text-xs font-semibold text-[#101418]">
                    Vehicle Details (Make, Model, Year, Trailer Info)
                  </label>
                  <input
                    id="sm-vehicle"
                    type="text"
                    value={vehicleDetails}
                    onChange={(e) => setVehicleDetails(e.target.value)}
                    placeholder="e.g., 2021 Freightliner Cascadia + 53' Dry Van"
                    className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="sm-date" className="block text-xs font-semibold text-[#101418]">
                      Preferred Date
                    </label>
                    <input
                      id="sm-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="sm-time" className="block text-xs font-semibold text-[#101418]">
                      Preferred Time Window
                    </label>
                    <select
                      id="sm-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:outline-none"
                    >
                      <option value="Morning (8:00 AM – 12:00 PM)">Morning (8:00 AM – 12:00 PM)</option>
                      <option value="Afternoon (12:00 PM – 5:00 PM)">Afternoon (12:00 PM – 5:00 PM)</option>
                      <option value="Evening / After-Hours Yard Window">Evening / After-Hours Yard Window</option>
                      <option value="Weekend Yard Window">Weekend Yard Window</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="sm-notes" className="block text-xs font-semibold text-[#101418]">
                    Maintenance Notes &amp; Site Access Details
                  </label>
                  <textarea
                    id="sm-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any inspection requests, gate codes, or specific checks needed..."
                    className="w-full px-3.5 py-3 rounded bg-white border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-6 py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm tracking-wide transition-colors"
                >
                  {submitting ? 'SUBMITTING REQUEST...' : 'BOOK YOUR SERVICE APPOINTMENT'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
