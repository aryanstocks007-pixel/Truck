import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Phone, MessageCircle, ShieldAlert, Upload, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

interface SubmissionResult {
  referenceId: string;
  submittedAt: string;
}

export function EmergencyRepairPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Emergency Roadside Assistance', path: '/emergency-truck-repair-brampton/' },
  ];

  usePageSeo({
    title: '24/7 Emergency Mobile Truck Repair Brampton | SRSS Truck and Trailer INC',
    description:
      '24/7 emergency mobile truck and trailer repair and tyre puncture assistance in Brampton, Ontario. Call +1 438-225-4321 or +1 742-688-1287 or submit an urgent roadside enquiry.',
    canonicalPath: '/emergency-truck-repair-brampton/',
    breadcrumbs,
    serviceSchema: {
      name: '24/7 Emergency Mobile Truck & Trailer Repair',
      description:
        '24/7 emergency roadside mobile truck and trailer repair assistance based in Brampton, Ontario.',
      serviceType: 'Emergency Roadside Assistance',
    },
  });

  const formLoadedAt = useRef(Date.now());
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [truckManufacturer, setTruckManufacturer] = useState('');
  const [truckModel, setTruckModel] = useState('');
  const [trailerType, setTrailerType] = useState('');
  const [problemDescription, setProblemDescription] = useState('');
  const [urgency, setUrgency] = useState('Immediate Roadside Breakdown');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please upload a JPG, PNG, or WebP photograph.');
      return;
    }
    if (file.size > 2.4 * 1024 * 1024) {
      setError('Photo size must be 2.4 MB or smaller.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
        setPhotoName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'emergency',
          fullName,
          phone,
          location,
          truckManufacturer,
          truckModel,
          trailerType,
          problemDescription,
          urgency,
          photoDataUrl,
          companyWebsite,
          formLoadedAt: formLoadedAt.current,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        submittedAt?: string;
        error?: string;
      };
      if (!response.ok || !data.ok || !data.referenceId) {
        setError(
          data.error ||
            'Unable to submit your emergency request. Please call +1 438-225-4321 or +1 742-688-1287 directly.'
        );
        return;
      }
      trackConversionEvent('emergency_enquiry_submit', urgency);
      setResult({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt || new Date().toISOString(),
      });
    } catch {
      setError(
        'Network error while sending your request. For immediate roadside help, call +1 438-225-4321 or +1 742-688-1287.'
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
            <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                24/7 Emergency Roadside Assistance · {BUSINESS.locationDisplay}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.03]">
                24/7 EMERGENCY TRUCK REPAIR IN BRAMPTON.
              </h1>
              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  When your truck breaks down unexpectedly, you need a repair service you can contact at any hour. SRSS Truck and Trailer INC provides 24/7 mobile truck and trailer repair assistance for commercial vehicle operators.
                </p>
                <p>
                  Whether your truck experiences a mechanical issue, tyre puncture, battery problem, electrical fault or another roadside concern, contact our team to discuss the situation. We understand the importance of minimising vehicle downtime and helping drivers find a suitable repair solution.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'emergency_page_hero_whatsapp')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm sm:text-base tracking-wide transition-colors tabular-nums"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP · {BUSINESS.phoneShort}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'emergency_page_hero_call_2')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm sm:text-base tracking-wide transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[240px] sm:min-h-[280px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={MEDIA.emergencyDivision.src}
                  alt={MEDIA.emergencyDivision.alt}
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackLabel="24/7 Emergency Roadside Truck Repair"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F6F8FA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded bg-[#FFFBEB] border border-[#FDE047] space-y-3">
              <div className="flex items-center gap-2.5 text-[#8A6800]">
                <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#101418]">
                  IMPORTANT ROADSIDE SAFETY NOTICE
                </h2>
              </div>
              <p className="text-sm text-[#101418] leading-relaxed">
                {BUSINESS.safetyNotice}
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Activate four-way hazard flashers, deploy reflective warning triangles in accordance with Ontario highway safety regulations, and stay well clear of moving traffic lanes.
              </p>
            </div>

            <div className="p-6 rounded bg-white border border-slate-200 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#101418]">
                DIRECT 24/7 DISPATCH LINES
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                For urgent roadside situations, calling directly is always the fastest way to confirm coverage and technician availability.
              </p>
              <div className="space-y-2.5">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'emergency_sidebar_whatsapp')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WHATSAPP {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'emergency_sidebar_call_2')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>CALL {BUSINESS.secondaryPhoneDisplay}</span>
                </a>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {BUSINESS.roadsideDisclaimer}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 rounded bg-white border border-slate-200">
              <div className="space-y-2 pb-6 border-b border-slate-200">
                <h2 className="font-display text-3xl font-bold text-[#101418]">
                  EMERGENCY ROADSIDE ENQUIRY FORM
                </h2>
                <p className="text-sm text-[#475569]">
                  Provide your current truck location and fault details below. Submitting sends your request directly to our dispatch intake system.
                </p>
              </div>

              {result ? (
                <div className="py-8 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold text-[#101418]">
                        EMERGENCY REQUEST RECORDED
                      </h3>
                      <p className="text-sm text-[#475569]">
                        Reference ID:{' '}
                        <span className="font-mono text-[#8A6800] font-bold">
                          {result.referenceId}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Your emergency service request has been recorded. For immediate confirmation and active roadside dispatch, please also call{' '}
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#101418] font-bold hover:text-[#8A6800] hover:underline tabular-nums"
                    >
                      {BUSINESS.phoneDisplay} (WhatsApp)
                    </a>{' '}
                    or{' '}
                    <a
                      href={BUSINESS.secondaryPhoneHref}
                      className="text-[#101418] font-bold hover:text-[#8A6800] hover:underline tabular-nums"
                    >
                      {BUSINESS.secondaryPhoneDisplay}
                    </a>{' '}
                    and mention your reference number.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setProblemDescription('');
                      setPhotoDataUrl(null);
                      setPhotoName('');
                      formLoadedAt.current = Date.now();
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 min-h-[44px] rounded border border-slate-300 hover:border-[#101418] text-sm font-semibold text-[#101418]"
                  >
                    Submit Another Emergency Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="em-company-website">Company Website</label>
                    <input
                      id="em-company-website"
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
                      <label htmlFor="em-name" className="block text-xs font-semibold text-[#101418]">
                        Full Name *
                      </label>
                      <input
                        id="em-name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Driver or dispatcher name"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="em-phone" className="block text-xs font-semibold text-[#101418]">
                        Phone Number *
                      </label>
                      <input
                        id="em-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 438-000-0000"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="em-location" className="block text-xs font-semibold text-[#101418]">
                      Current Truck Location (Highway, Exit, Intersection or Yard) *
                    </label>
                    <input
                      id="em-location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Hwy 410 Southbound near Steeles Ave, Brampton"
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="em-make" className="block text-xs font-semibold text-[#101418]">
                        Truck Manufacturer
                      </label>
                      <input
                        id="em-make"
                        type="text"
                        value={truckManufacturer}
                        onChange={(e) => setTruckManufacturer(e.target.value)}
                        placeholder="e.g., Freightliner, Volvo, Kenworth"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="em-model" className="block text-xs font-semibold text-[#101418]">
                        Truck Model
                      </label>
                      <input
                        id="em-model"
                        type="text"
                        value={truckModel}
                        onChange={(e) => setTruckModel(e.target.value)}
                        placeholder="e.g., Cascadia, VNL 860"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="em-trailer" className="block text-xs font-semibold text-[#101418]">
                        Trailer Type
                      </label>
                      <input
                        id="em-trailer"
                        type="text"
                        value={trailerType}
                        onChange={(e) => setTrailerType(e.target.value)}
                        placeholder="e.g., 53' Dry Van, Reefer, Bobtail"
                        className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="em-urgency" className="block text-xs font-semibold text-[#101418]">
                      Urgency Level *
                    </label>
                    <select
                      id="em-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value)}
                      className="w-full px-3.5 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    >
                      <option value="Immediate Roadside Breakdown">
                        Immediate Roadside Breakdown (Stopped Now)
                      </option>
                      <option value="Urgent Yard or Loading Dock Breakdown">
                        Urgent Yard or Loading Dock Breakdown
                      </option>
                      <option value="Same-Day Repair Needed">
                        Same-Day Repair Needed (Parked Safely)
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="em-problem" className="block text-xs font-semibold text-[#101418]">
                      Problem Description &amp; Dashboard Warnings *
                    </label>
                    <textarea
                      id="em-problem"
                      rows={4}
                      required
                      value={problemDescription}
                      onChange={(e) => setProblemDescription(e.target.value)}
                      placeholder="Describe the issue, tyre puncture location, warning lights, air pressure readings, leaks, or noises..."
                      className="w-full px-3.5 py-3 rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="em-photo" className="block text-xs font-semibold text-[#101418]">
                      Optional Photo Upload (Dashboard fault, tyre puncture, air line or damaged part — max 2.4 MB)
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="em-photo"
                        className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 hover:border-[#101418] text-xs font-semibold text-[#101418] transition-colors"
                      >
                        <Upload className="w-4 h-4 text-[#8A6800]" aria-hidden="true" />
                        <span>{photoName ? 'Change Photo' : 'Attach Photo'}</span>
                      </label>
                      <input
                        id="em-photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                      {photoName && (
                        <span className="inline-flex items-center gap-2 text-xs text-[#475569]">
                          <span className="truncate max-w-[200px]">{photoName}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setPhotoDataUrl(null);
                              setPhotoName('');
                            }}
                            aria-label="Remove attached photo"
                            className="text-[#101418] hover:text-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </span>
                      )}
                    </div>
                    {photoDataUrl && (
                      <div className="mt-2 w-40 h-28 rounded overflow-hidden border border-slate-300 bg-[#F6F8FA]">
                        <img
                          src={photoDataUrl}
                          alt="Uploaded vehicle issue preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full px-6 py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] disabled:opacity-60 text-[#101418] font-bold text-sm tracking-wide transition-colors"
                  >
                    {submitting ? 'SENDING EMERGENCY REQUEST...' : 'SUBMIT EMERGENCY SERVICE REQUEST'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
