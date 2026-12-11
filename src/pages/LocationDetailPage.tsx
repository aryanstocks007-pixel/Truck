import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, CheckCircle2, MapPin, AlertTriangle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { LOCATION_PAGES, getLocationBySlug } from '../data/locations';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionBanner } from '../components/ConversionBanner';

interface LocationDetailPageProps {
  slug: string;
}

export function LocationDetailPage({ slug }: LocationDetailPageProps) {
  const loc = getLocationBySlug(slug);

  const breadcrumbs = loc
    ? [
        { name: 'Home', path: '/' },
        { name: 'Service Areas', path: '/service-areas/' },
        { name: `Mobile Truck Repair ${loc.city}`, path: `/${loc.slug}/` },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Service Areas', path: '/service-areas/' },
      ];

  usePageSeo({
    title: loc ? loc.seoTitle : 'Service Area | SRSS Truck and Trailer INC',
    description: loc
      ? loc.metaDescription
      : 'Mobile heavy-duty truck and trailer repair in Brampton and confirmed Greater Toronto Area locations.',
    canonicalPath: loc ? `/${loc.slug}/` : '/service-areas/',
    breadcrumbs,
    faqs: loc?.faqs,
  });

  if (!loc) return null;

  const otherLocations = LOCATION_PAGES.filter((item) => item.slug !== loc.slug);

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-4xl space-y-5">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              {loc.regionLabel}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
              {loc.h1}
            </h1>
            <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl">
              {loc.introParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('phone_number_click', `location_${loc.city.toLowerCase()}_whatsapp`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WHATSAPP · {BUSINESS.phoneShort}</span>
              </a>
              <a
                href={BUSINESS.secondaryPhoneHref}
                onClick={() => trackConversionEvent('phone_number_click', `location_${loc.city.toLowerCase()}_2`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
              </a>
              <Link
                to="/emergency-truck-repair-brampton/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Request Emergency Repair</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/scheduled-truck-maintenance/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Book Scheduled Maintenance</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#101418]">
              KEY FREIGHT CORRIDORS &amp; YARD ZONES IN {loc.city.toUpperCase()}
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#475569]">
              {loc.corridorContext.map((corridor) => (
                <li key={corridor} className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6800] shrink-0 mt-1" aria-hidden="true" />
                  <span>{corridor}</span>
                </li>
              ))}
            </ul>
            <div className="p-5 rounded bg-white border border-slate-200 flex items-start gap-3 text-xs sm:text-sm text-[#475569]">
              <AlertTriangle className="w-4 h-4 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{loc.coverageNote}</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#101418]">
              LOCAL COMMERCIAL OPERATOR NEEDS
            </h2>
            <div className="space-y-4">
              {loc.localNeeds.map((need) => (
                <div
                  key={need.title}
                  className="p-6 rounded bg-white border border-slate-200 space-y-2"
                >
                  <h3 className="font-display text-2xl font-bold text-[#101418]">
                    {need.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{need.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl font-bold text-[#101418]">
              AVAILABLE MOBILE REPAIR ENQUIRIES FOR {loc.city.toUpperCase()}
            </h2>
            <p className="text-sm text-[#475569]">
              {BUSINESS.roadsideDisclaimer}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}/`}
                className="p-4 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] transition-colors flex items-center justify-between gap-3 group"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#101418] group-hover:text-[#8A6800]">
                  <CheckCircle2 className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <span>{service.name}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl font-bold text-[#101418]">
              {loc.city.toUpperCase()} SERVICE FAQS
            </h2>
            <FaqAccordion items={loc.faqs} defaultOpenIndex={0} />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#101418]">
              NEARBY COVERAGE PAGES
            </h2>
            <div className="space-y-3">
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  to={`/${other.slug}/`}
                  className="p-4 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] transition-colors flex items-center justify-between"
                >
                  <span className="text-sm font-semibold text-[#101418]">
                    Mobile Truck Repair {other.city}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#8A6800]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConversionBanner
        headline={`NEED MOBILE TRUCK SUPPORT IN ${loc.city.toUpperCase()}?`}
        description="Call SRSS Truck and Trailer INC 24/7 to confirm service coverage, share your vehicle symptoms, and arrange emergency or scheduled mobile support."
        trackingLabel={`location_${loc.city.toLowerCase()}_bottom`}
      />
    </div>
  );
}
