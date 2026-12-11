import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Phone, MessageCircle, Info } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { LOCATION_PAGES, OTHER_SURROUNDING_AREAS } from '../data/locations';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ConversionBanner } from '../components/ConversionBanner';

export function ServiceAreasPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas/' },
  ];

  usePageSeo({
    title: 'Service Areas | Mobile Truck Repair Brampton & GTA | SRSS Truck and Trailer INC',
    description:
      'SRSS Truck and Trailer INC is located at 156 Mill St S, Brampton, Ontario and responds to mobile truck and trailer repair enquiries in Mississauga, Toronto, Vaughan, Milton, Caledon, and surrounding GTA areas, subject to confirmed coverage.',
    canonicalPath: '/service-areas/',
    breadcrumbs,
  });

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Based at {BUSINESS.fullAddress} · Mobile Commercial Coverage
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
                MOBILE TRUCK REPAIR IN BRAMPTON AND SURROUNDING AREAS.
              </h1>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Brampton, Ontario is our primary operating market. We also support emergency roadside calls, tyre puncture repair, and scheduled on-site maintenance enquiries across surrounding Greater Toronto Area municipalities, subject to confirmed service coverage when you contact our team.
              </p>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'service_areas_whatsapp')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP · {BUSINESS.phoneShort}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'service_areas_call_2')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
                </a>
                <Link
                  to="/emergency-truck-repair-brampton/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors"
                >
                  <span>Emergency Request</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[300px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={MEDIA.fleetYard.src}
                  alt={MEDIA.fleetYard.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel="Brampton & GTA Service Coverage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418]">
              DEDICATED LOCAL COVERAGE GUIDES
            </h2>
            <p className="text-sm text-[#475569]">
              Select a municipality to view local freight corridor details, mobile repair capabilities, and coverage confirmation guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATION_PAGES.map((loc) => (
              <article
                key={loc.slug}
                className="p-6 rounded bg-white border border-slate-200 hover:border-[#FFD21F] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-bold text-[#8A6800]">{loc.regionLabel}</p>
                  <h3 className="font-display text-3xl font-bold text-[#101418] flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#8A6800] shrink-0" aria-hidden="true" />
                    <span>{loc.city}</span>
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {loc.introParagraphs[0]}
                  </p>
                </div>

                <Link
                  to={`/${loc.slug}/`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#101418] hover:text-[#8A6800] transition-colors pt-3 border-t border-slate-100"
                >
                  <span>Mobile Truck Repair {loc.city}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-bold text-[#101418]">
              ADDITIONAL SURROUNDING ENQUIRY AREAS
            </h2>
            <p className="text-sm text-[#475569]">
              Mobile service outside Brampton is subject to confirmed service coverage, technician availability, and site safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {OTHER_SURROUNDING_AREAS.map((area) => (
              <div
                key={area.name}
                className="p-5 rounded bg-[#F6F8FA] border border-slate-200 space-y-1.5"
              >
                <h3 className="font-bold text-[#101418]">{area.name}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {area.note}
                </p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded bg-[#F6F8FA] border border-slate-200 flex items-start gap-4 text-sm text-[#475569]">
            <Info className="w-5 h-5 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[#101418]">Coverage Notice: </strong>
              SRSS Truck and Trailer INC operates as a mobile service based at 156 Mill St S, Brampton, Ontario without separate physical storefront branches in surrounding municipalities. Please call{' '}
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
              with your exact location to confirm availability before dispatch.
            </p>
          </div>
        </div>
      </section>

      <ConversionBanner trackingLabel="service_areas_bottom_cta" />
    </div>
  );
}
