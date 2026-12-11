import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  ArrowRight,
  Clock,
  Wrench,
  ShieldAlert,
  CalendarClock,
  MapPin,
  Truck,
  Cpu,
  MessageSquare,
  MessageCircle,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { SERVICES, type ServiceCategory } from '../data/services';
import { LOCATION_PAGES, OTHER_SURROUNDING_AREAS } from '../data/locations';
import { FAQS } from '../data/faqs';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { SafeImage } from '../components/SafeImage';
import { ServiceCard } from '../components/ServiceCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionBanner } from '../components/ConversionBanner';

const TRUST_ITEMS = [
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Reach our mobile dispatch lines day or night, including weekends and holidays.',
  },
  {
    icon: Wrench,
    title: 'Mobile On-Site Service',
    description: 'Repair and maintenance brought directly to your yard, dock, or safe roadside location.',
  },
  {
    icon: ShieldAlert,
    title: 'Emergency Roadside Assistance',
    description: 'Immediate breakdown enquiries for mechanical, electrical, air, battery, and tyre puncture faults.',
  },
  {
    icon: CalendarClock,
    title: 'Scheduled Maintenance',
    description: 'Planned on-site preventive maintenance appointments for single trucks and fleets.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: '24/7 Availability',
    description:
      'Commercial transportation runs around the clock. Drivers and fleet managers can contact SRSS Truck and Trailer INC at any hour to discuss urgent or planned service needs.',
  },
  {
    number: '02',
    title: 'Mobile Convenience',
    description:
      'Service calls are brought directly to customer yards, loading docks, and safe roadside locations—reducing unnecessary shop shuttles, subject to service availability.',
  },
  {
    number: '03',
    title: 'Emergency Assistance',
    description:
      'Focused support for unexpected mechanical, electrical, battery, air-system, tyre puncture, tire, and trailer breakdowns so operators can assess safe repair options quickly.',
  },
  {
    number: '04',
    title: 'Scheduled Maintenance',
    description:
      'Arrange planned preventive maintenance and on-site mechanical inspections around your dispatch schedule to help prevent avoidable roadside interruptions.',
  },
  {
    number: '05',
    title: 'Fleet Service Enquiries',
    description:
      'Dedicated enquiry support for transportation companies, logistics operators, and commercial fleet managers looking to coordinate multi-vehicle mobile service.',
  },
  {
    number: '06',
    title: 'Brampton-Based Business',
    description:
      'A local commercial mobile repair business located at 156 Mill St S, Brampton, Ontario, serving Brampton and confirmed surrounding Greater Toronto Area corridors.',
  },
];

const SERVICE_FILTERS: Array<'All' | ServiceCategory> = [
  'All',
  'Emergency & Roadside',
  'Engine & Emissions',
  'Brakes, Air & Chassis',
  'Trailer & Maintenance',
];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');
  const homeFaqs = FAQS.filter((item) => item.featuredOnHome);

  usePageSeo({
    title: '24/7 Mobile Truck & Trailer Repair Brampton | SRSS Truck and Trailer INC',
    description:
      'SRSS Truck and Trailer INC provides 24/7 mobile heavy-duty truck and trailer repair, tyre puncture repair, emergency roadside assistance, and scheduled on-site maintenance at 156 Mill St S, Brampton, Ontario. Call +1 438-225-4321 or +1 742-688-1287.',
    canonicalPath: '/',
    faqs: homeFaqs,
  });

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div>
      {/* SECTION 2: WHITE & YELLOW EDITORIAL SPLIT HERO */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <p className="text-xs sm:text-sm font-bold tracking-wider text-[#8A6800]">
                {BUSINESS.tagline}
              </p>

              <h1 className="font-display font-bold text-[#101418] leading-[1.03] tracking-tight text-[clamp(2rem,7vw,4rem)]">
                24/7 MOBILE TRUCK &amp; TRAILER REPAIR IN BRAMPTON.
              </h1>

              <p className="font-display text-lg sm:text-2xl font-bold text-[#8A6800] tracking-wide">
                EMERGENCY ROADSIDE ASSISTANCE, TYRE PUNCTURE REPAIR &amp; SCHEDULED MAINTENANCE.
              </p>

              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                <p>
                  When your truck breaks down or your fleet needs maintenance, SRSS Truck and Trailer INC is ready to help.
                </p>
                <p>
                  We provide 24/7 mobile truck and trailer repair services, tyre puncture repair, emergency roadside assistance and scheduled on-site maintenance in Brampton and confirmed surrounding service areas.
                </p>
                <p>
                  Whether you need immediate repair assistance or want to schedule preventive maintenance, we bring our service directly to your location.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1 sm:pt-2">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'hero_whatsapp_now')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm sm:text-base tracking-wide transition-colors duration-150 whitespace-nowrap tabular-nums"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP · {BUSINESS.phoneShort}</span>
                </a>

                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'hero_call_now_2')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 min-h-[52px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm sm:text-base tracking-wide transition-colors duration-150 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>CALL · {BUSINESS.secondaryPhoneShort}</span>
                </a>

                <Link
                  to="/contact/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 min-h-[52px] rounded border border-slate-300 bg-white hover:border-[#101418] text-[#101418] font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap"
                >
                  <span>BOOK A SERVICE CALL</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 text-xs sm:text-sm text-[#475569]">
                <span className="font-semibold text-[#101418]">Available 24/7</span>
                <span aria-hidden="true" className="text-[#8A6800]">·</span>
                <span>{BUSINESS.fullAddress}</span>
                <span aria-hidden="true" className="text-[#8A6800]">·</span>
                <span>Mobile Truck &amp; Trailer Repair</span>
                <span aria-hidden="true" className="text-[#8A6800]">·</span>
                <span>Emergency and Scheduled Services</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA] aspect-[4/3] lg:aspect-[5/6] shadow-sm">
                <SafeImage
                  src={MEDIA.heroRoadside.src}
                  alt={MEDIA.heroRoadside.alt}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-xs border-t-4 border-[#FFD21F] px-4 sm:px-5 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#8A6800]">
                      Brampton Mobile Dispatch
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#101418]">
                      {BUSINESS.streetAddress}, {BUSINESS.city}, ON
                    </p>
                  </div>
                  <Link
                    to="/contact/#location-map"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101418] hover:text-[#8A6800] whitespace-nowrap shrink-0 py-1"
                  >
                    <MapPin className="w-4 h-4 text-[#8A6800]" aria-hidden="true" />
                    <span>View Map</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: HORIZONTAL TRUST BAR */}
      <section aria-label="Core Service Highlights" className="bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`py-6 sm:py-7 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex items-start gap-4 ${
                    idx < 2 ? 'sm:border-b sm:border-slate-200 lg:border-b-0' : ''
                  } ${idx % 2 === 1 ? 'sm:pl-6 lg:pl-6' : 'sm:pr-6 lg:pr-6'}`}
                >
                  <div className="w-10 h-10 rounded bg-[#FFD21F] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#101418]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display text-lg font-bold text-[#101418] leading-tight">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT SRSS TRUCK AND TRAILER INC */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                About {BUSINESS.name} · {BUSINESS.locationDisplay}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101418] leading-[1.08]">
                YOUR TRUSTED MOBILE TRUCK REPAIR PARTNER.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                <p>
                  At SRSS Truck and Trailer INC, we understand that commercial vehicles are essential to keeping businesses running. A breakdown can affect delivery schedules, increase operating costs and create unnecessary stress for drivers and fleet managers.
                </p>
                <p>
                  That&apos;s why we provide mobile truck and trailer repair assistance designed around the needs of commercial vehicle operators. Located at 156 Mill St S in Brampton, Ontario, we offer emergency mobile repair assistance as well as scheduled maintenance and service calls.
                </p>
                <p>
                  Our goal is to make truck repair more convenient by bringing professional service directly to the customer&apos;s location. Whether you operate one truck or manage a fleet, contact SRSS Truck and Trailer INC for mobile repair and maintenance support.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/about/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm transition-colors duration-150 whitespace-nowrap"
                >
                  <span>LEARN MORE ABOUT US</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[320px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={MEDIA.brakesAndTrailer.src}
                  alt={MEDIA.brakesAndTrailer.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel="Mobile Commercial Truck Inspection"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR TWO MAIN SERVICE DIVISIONS */}
      <section className="py-16 lg:py-24 bg-[#F6F8FA] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              Two Dedicated Mobile Service Divisions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101418] leading-tight">
              EMERGENCY ROADSIDE SUPPORT OR PLANNED ON-SITE MAINTENANCE.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* DIVISION A: EMERGENCY MOBILE TRUCK REPAIR */}
            <article className="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200">
                  <SafeImage
                    src={MEDIA.emergencyDivision.src}
                    alt={MEDIA.emergencyDivision.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel="24/7 Emergency Mobile Truck Repair"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                    Division A · Emergency Mobile Truck Repair
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#101418] leading-tight">
                    TRUCK BREAKDOWN? WE COME TO YOU – 24/7.
                  </h3>
                  <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    <p>
                      Truck breakdowns don&apos;t follow a schedule. SRSS Truck and Trailer INC provides 24/7 emergency mobile truck and trailer repair assistance.
                    </p>
                    <p>
                      Whether you&apos;re experiencing a mechanical problem, electrical fault, air leak, tyre puncture, tire issue or another vehicle-related problem, contact our team to request roadside service. Tell us your current location and describe the issue so we can assess your service request.
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-xs font-semibold text-[#475569]">24/7 Emergency Lines</span>
                  <div className="flex flex-wrap items-center gap-3 tabular-nums">
                    <a
                      href={BUSINESS.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversionEvent('phone_number_click', 'division_a_whatsapp')}
                      className="font-mono font-bold text-[#101418] hover:text-[#8A6800]"
                    >
                      {BUSINESS.phoneDisplay} (WhatsApp)
                    </a>
                    <span className="text-slate-300">/</span>
                    <a
                      href={BUSINESS.secondaryPhoneHref}
                      onClick={() => trackConversionEvent('phone_number_click', 'division_a_phone_2')}
                      className="font-mono font-bold text-[#101418] hover:text-[#8A6800]"
                    >
                      {BUSINESS.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
                <Link
                  to="/emergency-truck-repair-brampton/"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150"
                >
                  <span>REQUEST EMERGENCY SERVICE</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* DIVISION B: SCHEDULED MOBILE MAINTENANCE */}
            <article className="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col justify-between shadow-2xs">
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200">
                  <SafeImage
                    src={MEDIA.scheduledDivision.src}
                    alt={MEDIA.scheduledDivision.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel="Scheduled Mobile Truck Maintenance"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                    Division B · Scheduled Mobile Maintenance
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#101418] leading-tight">
                    PREVENT BREAKDOWNS BEFORE THEY HAPPEN.
                  </h3>
                  <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    <p>
                      Keeping commercial vehicles maintained is essential for safe and reliable operations. SRSS Truck and Trailer INC also provides scheduled mobile maintenance and repair appointments at customer locations.
                    </p>
                    <p>
                      Whether you operate a single commercial vehicle or manage a transportation fleet, arrange an on-site appointment that works with your schedule. Reduce unnecessary workshop visits and make maintenance more convenient with mobile service.
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#475569]">Owner-Operators &amp; Fleets</span>
                  <Link
                    to="/fleet-truck-maintenance/"
                    className="text-xs font-bold text-[#101418] hover:text-[#8A6800] transition-colors"
                  >
                    Managing a fleet? View Fleet Services →
                  </Link>
                </div>
                <Link
                  to="/scheduled-truck-maintenance/"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150"
                >
                  <span>BOOK A MAINTENANCE APPOINTMENT</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 6: COMPLETE 13 SERVICES SECTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Mobile Heavy-Duty Repair &amp; Maintenance Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101418] leading-tight">
                COMMERCIAL TRUCK &amp; TRAILER SERVICES.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Explore our {SERVICES.length} mobile heavy-duty service areas—including 24/7 tyre puncture repair—across Brampton and confirmed Greater Toronto Area locations.
              </p>
            </div>

            {/* Interactive Category Filter Control */}
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="w-full lg:w-auto flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1 bg-[#F6F8FA] border border-slate-200 rounded overflow-x-auto no-scrollbar"
            >
              {SERVICE_FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2.5 min-h-[44px] text-xs font-bold rounded transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FFD21F] text-[#101418]'
                        : 'text-[#475569] hover:text-[#101418]'
                    }`}
                  >
                    {cat === 'All' ? `All ${SERVICES.length} Services` : cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded bg-[#F6F8FA] border border-slate-200 text-sm text-[#475569] leading-relaxed">
            <strong className="text-[#101418] font-semibold">Service Assessment Notice: </strong>
            Not every mechanical or electrical issue can be completed roadside. {BUSINESS.roadsideDisclaimer}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE SRSS TRUCK AND TRAILER INC */}
      <section className="py-16 lg:py-24 bg-[#F6F8FA] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              Built for Owner-Operators &amp; Commercial Fleets
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101418] leading-tight">
              WHY COMMERCIAL DRIVERS CHOOSE MOBILE SERVICE.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-7 rounded bg-white border border-slate-200 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#8A6800] tabular-nums block">
                  {item.number}.
                </span>
                <h3 className="font-display text-2xl font-bold text-[#101418]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: SERVICE AREAS OVERVIEW */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Service Coverage · Brampton &amp; Greater Toronto Area
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101418] leading-tight">
                MOBILE TRUCK REPAIR IN BRAMPTON AND SURROUNDING AREAS.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                SRSS Truck and Trailer INC is located at 156 Mill St S, Brampton, Ontario. Alongside our primary Brampton service area, we welcome mobile repair and scheduled maintenance enquiries across surrounding GTA corridors, subject to confirmed service coverage when you call.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {LOCATION_PAGES.map((loc) => (
                  <Link
                    key={loc.slug}
                    to={`/${loc.slug}/`}
                    className="p-4 rounded bg-[#F6F8FA] border border-slate-200 hover:border-[#FFD21F] transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <p className="font-semibold text-[#101418] group-hover:text-[#8A6800] transition-colors flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                        <span>{loc.city}</span>
                      </p>
                      <p className="text-xs text-[#475569] mt-0.5">
                        {loc.isPrimary ? 'Primary Base' : 'Subject to confirmed coverage'}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#475569] group-hover:text-[#101418] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <p className="text-xs text-[#475569] leading-relaxed">
                Additional surrounding enquiry areas:{' '}
                {OTHER_SURROUNDING_AREAS.map((a) => a.name).join(' · ')}. Call{' '}
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'service_areas_inline_whatsapp')}
                  className="text-[#101418] font-bold hover:text-[#8A6800] tabular-nums"
                >
                  {BUSINESS.phoneDisplay} (WhatsApp)
                </a>{' '}
                or{' '}
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'service_areas_inline_2')}
                  className="text-[#101418] font-bold hover:text-[#8A6800] tabular-nums"
                >
                  {BUSINESS.secondaryPhoneDisplay}
                </a>{' '}
                to confirm coverage for your exact location.
              </p>

              <div>
                <Link
                  to="/service-areas/"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#8A6800] hover:underline"
                >
                  <span>View full Service Areas &amp; GTA Coverage Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-md overflow-hidden border border-slate-200 bg-[#F6F8FA]">
                <SafeImage
                  src={MEDIA.fleetYard.src}
                  alt={MEDIA.fleetYard.alt}
                  className="w-full h-full object-cover"
                  fallbackLabel="Brampton & GTA Commercial Fleet Yard"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: PRE-DISPATCH DIAGNOSTIC & FLEET TOOLS CALLOUT */}
      <section className="py-12 bg-[#F6F8FA] border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded bg-[#FFD21F] flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5 text-[#101418]" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101418]">
                PRE-DISPATCH DIAGNOSTIC &amp; ONTARIO CORRIDOR HUB.
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Prepare fault symptoms before calling dispatch, look up current Ontario MTO commercial vehicle advisories with live search sources, or generate high-resolution fleet visuals.
              </p>
            </div>
          </div>
          <Link
            to="/diagnostics/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Pre-Dispatch Tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* SECTION 10: CUSTOMER REVIEWS & FEEDBACK (VERIFIED NEUTRAL STATE) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              Customer Feedback · Google Reviews Ready
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418]">
              WHAT OUR CUSTOMERS SAY.
            </h2>
            <div className="p-6 sm:p-8 rounded bg-[#F6F8FA] border border-slate-200 flex flex-col sm:flex-row items-start gap-5">
              <div className="w-11 h-11 rounded bg-[#FFD21F] flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-[#101418]" aria-hidden="true" />
              </div>
              <div className="space-y-3">
                <p className="text-base sm:text-lg text-[#101418] font-semibold">
                  Your feedback helps us continue improving our service.
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Verified customer reviews will be published here once connected to the official SRSS Truck and Trailer INC Google Business Profile. We never display fabricated testimonials or unverified ratings.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#101418]">
                    <Truck className="w-3.5 h-3.5 text-[#8A6800]" aria-hidden="true" />
                    Serving Brampton &amp; confirmed GTA commercial operators
                  </span>
                  <Link to="/contact/" className="text-[#8A6800] font-bold hover:underline">
                    Share feedback with our team →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: HOMEPAGE FAQ SECTION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-bold tracking-wider text-[#8A6800]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418] leading-tight">
                CLEAR ANSWERS BEFORE YOU CALL.
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Straightforward information on 24/7 availability, mobile repair scope, Brampton coverage, and fleet maintenance enquiries.
              </p>
              <div className="pt-2">
                <Link
                  to="/faq/"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#8A6800] hover:underline"
                >
                  <span>Read all {FAQS.length} frequently asked questions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={homeFaqs} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: CONVERSION BANNER */}
      <ConversionBanner trackingLabel="home_bottom_cta" />
    </div>
  );
}
