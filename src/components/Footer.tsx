import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES } from '../data/services';
import { LOCATION_PAGES } from '../data/locations';
import { trackConversionEvent } from '../lib/analytics';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F6F8FA] border-t border-slate-200 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link to="/" aria-label={`${BUSINESS.name} Home`} className="inline-block">
              <BrandMark />
            </Link>
            <p className="text-sm text-[#101418] font-semibold">
              24/7 Mobile Truck and Trailer Repair.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              Emergency roadside assistance, tyre puncture repair, scheduled on-site maintenance, and commercial fleet support based in Brampton, Ontario.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-[#334155]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8A6800] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.availability}</span>
              </p>
              <div className="space-y-1 pt-1">
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('phone_number_click', 'footer_whatsapp_1')}
                    className="py-1 text-[#101418] font-bold hover:text-[#8A6800] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay} (WhatsApp)
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <a
                    href={BUSINESS.secondaryPhoneHref}
                    onClick={() => trackConversionEvent('phone_number_click', 'footer_phone_2')}
                    className="py-1 text-[#101418] font-bold hover:text-[#8A6800] transition-colors tabular-nums"
                  >
                    {BUSINESS.secondaryPhoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-lg font-bold tracking-wide text-[#101418]">
              Core Services
            </h2>
            <ul className="space-y-1 text-sm text-[#475569]">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}/`}
                    className="inline-block py-1 hover:text-[#101418] transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services/tyre-puncture-repair/"
                  className="inline-block py-1 hover:text-[#101418] transition-colors"
                >
                  Tyre Puncture Repair
                </Link>
              </li>
              <li>
                <Link
                  to="/services/"
                  className="inline-block py-1 text-[#8A6800] font-semibold hover:underline"
                >
                  View all {SERVICES.length} services
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-lg font-bold tracking-wide text-[#101418]">
              Service Divisions
            </h2>
            <ul className="space-y-1 text-sm text-[#475569]">
              <li>
                <Link
                  to="/emergency-truck-repair-brampton/"
                  className="inline-block py-1 hover:text-[#101418] transition-colors"
                >
                  Emergency Roadside Repair
                </Link>
              </li>
              <li>
                <Link
                  to="/scheduled-truck-maintenance/"
                  className="inline-block py-1 hover:text-[#101418] transition-colors"
                >
                  Scheduled Maintenance
                </Link>
              </li>
              <li>
                <Link
                  to="/fleet-truck-maintenance/"
                  className="inline-block py-1 hover:text-[#101418] transition-colors"
                >
                  Fleet Maintenance
                </Link>
              </li>
              <li>
                <Link
                  to="/diagnostics/"
                  className="inline-block py-1 hover:text-[#101418] transition-colors"
                >
                  Pre-Dispatch Diagnostics
                </Link>
              </li>
              <li>
                <Link to="/reviews/" className="inline-block py-1 hover:text-[#101418] transition-colors">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link to="/faq/" className="inline-block py-1 hover:text-[#101418] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/about/" className="inline-block py-1 hover:text-[#101418] transition-colors">
                  About SRSS INC
                </Link>
              </li>
              <li>
                <Link to="/contact/" className="inline-block py-1 hover:text-[#101418] transition-colors">
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-lg font-bold tracking-wide text-[#101418]">
              Service Areas
            </h2>
            <ul className="space-y-1 text-sm text-[#475569]">
              {LOCATION_PAGES.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    to={`/${loc.slug}/`}
                    className="inline-block py-1 hover:text-[#101418] transition-colors"
                  >
                    Mobile Truck Repair {loc.city}
                    {loc.isPrimary ? ' (Primary Base)' : ''}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/service-areas/"
                  className="inline-block py-1 text-[#8A6800] font-semibold hover:underline"
                >
                  All surrounding GTA areas
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#475569]">
          <p>
            © {year} {BUSINESS.name}. All rights reserved. {BUSINESS.fullAddress}.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy/" className="py-1 hover:text-[#101418] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions/" className="py-1 hover:text-[#101418] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/dispatch/" className="py-1 hover:text-[#101418] transition-colors">
              Dispatch Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
