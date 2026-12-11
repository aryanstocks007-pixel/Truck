import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, ShieldCheck, Wrench, Clock, Truck } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ConversionBanner } from '../components/ConversionBanner';

const PRINCIPLES = [
  {
    icon: Clock,
    title: '24/7 Direct Communication',
    detail:
      'Breakdowns happen overnight, early morning, and on weekends. Calling +1 438-225-4321 or +1 742-688-1287 connects you directly to discuss your location, truck symptoms, and mobile availability.',
  },
  {
    icon: Wrench,
    title: 'Practical Mobile Service Model',
    detail:
      'Instead of immediately arranging a tow for every mechanical or electrical issue, we evaluate whether a safe, effective repair or preventive maintenance appointment can be performed right at your location.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Roadside Assessment',
    detail:
      'Safety comes before convenience. We never promise that every repair can be completed roadside—our technician assesses site safety, mechanical complexity, and parts availability honestly.',
  },
  {
    icon: Truck,
    title: 'Built for Single Trucks & Fleets',
    detail:
      'Whether you are an independent owner-operator parked in Brampton or a fleet manager coordinating scheduled yard maintenance, our service model adapts to commercial operating realities.',
  },
];

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about/' },
  ];

  usePageSeo({
    title: 'About SRSS Truck and Trailer INC | Mobile Truck Repair Brampton',
    description:
      'Learn about SRSS Truck and Trailer INC—located at 156 Mill St S, Brampton, Ontario, offering 24/7 mobile heavy-duty truck and trailer repair, tyre puncture repair, and scheduled maintenance.',
    canonicalPath: '/about/',
    breadcrumbs,
  });

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                About {BUSINESS.name} · {BUSINESS.fullAddress}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
                YOUR TRUSTED MOBILE TRUCK REPAIR PARTNER.
              </h1>
              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  At SRSS Truck and Trailer INC, we understand that commercial vehicles are essential to keeping businesses running. A breakdown can affect delivery schedules, increase operating costs and create unnecessary stress for drivers and fleet managers.
                </p>
                <p>
                  That&apos;s why we provide mobile truck and trailer repair assistance designed around the needs of commercial vehicle operators. Located at 156 Mill St S in Brampton, Ontario, we offer emergency mobile repair assistance, tyre puncture repair, as well as scheduled maintenance and service calls.
                </p>
                <p>
                  Our goal is to make truck repair more convenient by bringing professional service directly to the customer&apos;s location. Whether you operate one truck or manage a fleet, contact SRSS Truck and Trailer INC for mobile repair and maintenance support.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-2">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'about_whatsapp')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP · {BUSINESS.phoneShort}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'about_call_now_2')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
                </a>
                <Link
                  to="/services/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[340px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={MEDIA.scheduledDivision.src}
                  alt={MEDIA.scheduledDivision.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel="SRSS Truck and Trailer INC Mobile Technician"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              How We Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418]">
              DIRECT MOBILE SUPPORT BUILT AROUND COMMERCIAL OPERATIONS.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 sm:p-8 rounded bg-white border border-slate-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded bg-[#FFD21F] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#101418]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#101418]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded bg-[#F6F8FA] border border-slate-200 space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#101418]">
              ROADSIDE SAFETY &amp; ASSESSMENT POLICY
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-4xl">
              {BUSINESS.roadsideDisclaimer} {BUSINESS.safetyNotice}
            </p>
          </div>
        </div>
      </section>

      <ConversionBanner trackingLabel="about_bottom_cta" />
    </div>
  );
}
