import { Link, useParams } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { BUSINESS, getWhatsappHref } from '../data/business';
import { MEDIA } from '../data/media';
import { SERVICES, getServiceBySlug } from '../data/services';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ConversionBanner } from '../components/ConversionBanner';

export function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  const breadcrumbs = service
    ? [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
        { name: service.name, path: `/services/${service.slug}/` },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services/' },
      ];

  usePageSeo({
    title: service
      ? service.seoTitle
      : 'Service Not Found | SRSS Truck and Trailer INC',
    description: service
      ? service.metaDescription
      : `Browse all ${SERVICES.length} mobile truck and trailer repair services offered by SRSS Truck and Trailer INC in Brampton, Ontario.`,
    canonicalPath: service ? `/services/${service.slug}/` : '/services/',
    breadcrumbs,
    serviceSchema: service
      ? {
          name: service.name,
          description: service.shortDescription,
          serviceType: service.category,
        }
      : undefined,
  });

  if (!service) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h1 className="font-display text-4xl font-bold text-[#101418]">
            SERVICE PAGE NOT FOUND.
          </h1>
          <p className="text-[#475569]">
            The requested service page could not be located. Browse all {SERVICES.length} mobile truck and trailer repair services below or call {BUSINESS.phoneDisplay} / {BUSINESS.secondaryPhoneDisplay}.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/services/"
              className="px-5 py-3 rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm"
            >
              View All Services
            </Link>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded border border-slate-300 text-[#101418] font-semibold text-sm tabular-nums"
            >
              WhatsApp {BUSINESS.phoneShort}
            </a>
          </div>
        </div>
      </section>
    );
  }

  const media = service.imageKey ? MEDIA[service.imageKey] : MEDIA.heroRoadside;
  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#475569]">
                <span className="font-mono font-bold text-[#8A6800] tabular-nums">
                  Service {service.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{service.category}</span>
                <span aria-hidden="true">·</span>
                <span>Brampton, Ontario</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
                {service.name.toUpperCase()}
              </h1>

              <p className="text-base sm:text-lg text-[#101418] font-medium leading-relaxed">
                {service.shortDescription}
              </p>

              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                {service.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsappHref(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('phone_number_click', `service_${service.slug}_whatsapp`)
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP · {BUSINESS.phoneShort}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() =>
                    trackConversionEvent('phone_number_click', `service_${service.slug}_call_2`)
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
                </a>
                <a
                  href={getWhatsappHref(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent('phone_number_click', `service_${service.slug}_request_whatsapp`)
                  }
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <span>Request This Service</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[240px] sm:min-h-[300px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={media.src}
                  alt={media.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel={service.name}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101418]">
              COMMON SERVICE SITUATIONS
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#475569]">
              {service.commonSituations.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#8A6800] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101418]">
              DETAILS TO SHARE WHEN CALLING
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#475569]">
              {service.whatToShare.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 text-[#8A6800] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="p-6 rounded bg-white border border-slate-200 flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-sm text-[#475569] leading-relaxed">
              <p className="font-semibold text-[#101418]">
                Roadside Feasibility &amp; Safety Assessment
              </p>
              <p>{service.roadsideNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-[#101418]">
              OTHER MOBILE REPAIR SERVICES
            </h2>
            <Link
              to="/services/"
              className="text-sm font-bold text-[#8A6800] hover:underline"
            >
              View all {SERVICES.length} services →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}/`}
                className="p-6 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] transition-colors space-y-2"
              >
                <span className="font-mono text-xs font-bold text-[#8A6800] tabular-nums">
                  {rel.number}.
                </span>
                <h3 className="font-display text-2xl font-bold text-[#101418]">
                  {rel.name}
                </h3>
                <p className="text-sm text-[#475569] line-clamp-3">
                  {rel.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConversionBanner
        secondaryLabel="Request Emergency Repair"
        secondaryTo="/emergency-truck-repair-brampton/"
        trackingLabel={`service_${service.slug}_bottom`}
      />
    </div>
  );
}
