import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES, type ServiceCategory } from '../data/services';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceCard } from '../components/ServiceCard';
import { ConversionBanner } from '../components/ConversionBanner';

const FILTERS: Array<'All' | ServiceCategory> = [
  'All',
  'Emergency & Roadside',
  'Engine & Emissions',
  'Brakes, Air & Chassis',
  'Trailer & Maintenance',
];

export function ServicesPage() {
  const [category, setCategory] = useState<'All' | ServiceCategory>('All');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
  ];

  usePageSeo({
    title: 'Mobile Truck & Trailer Repair Services Brampton | SRSS Truck and Trailer INC',
    description:
      'Explore 13 mobile heavy-duty truck and trailer repair services in Brampton, Ontario: diesel engine, DPF, SCR, brakes, air leaks, electrical, tyre puncture repair, tires, batteries, and scheduled maintenance.',
    canonicalPath: '/services/',
    breadcrumbs,
  });

  const visibleServices =
    category === 'All' ? SERVICES : SERVICES.filter((s) => s.category === category);

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                {SERVICES.length} Mobile Commercial Repair &amp; Maintenance Capabilities
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
                MOBILE TRUCK &amp; TRAILER REPAIR SERVICES.
              </h1>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                SRSS Truck and Trailer INC supports commercial operators in Brampton and confirmed Greater Toronto Area locations with 24/7 emergency roadside service, mobile tyre puncture repair, and scheduled yard maintenance.
              </p>
            </div>

            <div className="w-full lg:w-auto grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 shrink-0">
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('phone_number_click', 'services_top_whatsapp')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WHATSAPP · {BUSINESS.phoneShort}</span>
              </a>
              <a
                href={BUSINESS.secondaryPhoneHref}
                onClick={() => trackConversionEvent('phone_number_click', 'services_top_call_2')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
              </a>
              <Link
                to="/emergency-truck-repair-brampton/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Emergency Request</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter commercial repair services"
            className="w-full sm:w-fit flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1 bg-[#F6F8FA] border border-slate-200 rounded overflow-x-auto no-scrollbar"
          >
            {FILTERS.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={`px-3.5 py-2.5 min-h-[44px] text-xs font-bold rounded transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FFD21F] text-[#101418]'
                      : 'text-[#475569] hover:text-[#101418]'
                  }`}
                >
                  {item === 'All' ? `All ${SERVICES.length} Services` : item}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F6F8FA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleServices.map((service) => (
              <ServiceCard key={service.slug} service={service} showImage={Boolean(service.imageKey)} />
            ))}
          </div>

          <div className="p-6 rounded bg-white border border-slate-200 space-y-2 text-sm text-[#475569] leading-relaxed">
            <p className="text-[#101418] font-semibold">
              Roadside Feasibility &amp; Technician Assessment
            </p>
            <p>
              Not every mechanical, emissions, tyre, or structural repair can be safely completed at the roadside. {BUSINESS.roadsideDisclaimer}
            </p>
          </div>
        </div>
      </section>

      <ConversionBanner trackingLabel="services_bottom_cta" />
    </div>
  );
}
