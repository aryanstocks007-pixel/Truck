import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { trackConversionEvent } from '../lib/analytics';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about/' },
  { label: 'Services', to: '/services/' },
  { label: 'Emergency Repair', to: '/emergency-truck-repair-brampton/' },
  { label: 'Scheduled Maintenance', to: '/scheduled-truck-maintenance/' },
  { label: 'Fleet Services', to: '/fleet-truck-maintenance/' },
  { label: 'Service Areas', to: '/service-areas/' },
  { label: 'Reviews', to: '/reviews/' },
  { label: 'Contact', to: '/contact/' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(to);
  };

  return (
    <>
      <div className="hidden md:block bg-[#F6F8FA] border-b border-slate-200 text-xs text-[#334155]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium text-[#101418] truncate">
            <MapPin className="w-3.5 h-3.5 text-[#8A6800] shrink-0" aria-hidden="true" />
            <span>{BUSINESS.fullAddress}</span>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="text-[#475569]">{BUSINESS.availabilityShort}</span>
          </div>
          <div className="flex items-center gap-4 shrink-0 tabular-nums">
            <span className="text-[#475569]">24/7 Dispatch Lines:</span>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('phone_number_click', 'topbar_whatsapp_primary')}
              className="inline-flex items-center gap-1 font-bold text-[#101418] hover:text-[#8A6800] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#8A6800] shrink-0" aria-hidden="true" />
              <span>WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <span className="text-slate-300" aria-hidden="true">/</span>
            <a
              href={BUSINESS.secondaryPhoneHref}
              onClick={() => trackConversionEvent('phone_number_click', 'topbar_secondary_phone')}
              className="font-bold text-[#101418] hover:text-[#8A6800] transition-colors whitespace-nowrap"
            >
              {BUSINESS.secondaryPhoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-[1440px] mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3 xl:gap-6">
          <Link
            to="/"
            aria-label={`${BUSINESS.name} Home`}
            className="min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFD21F]"
          >
            <span className="hidden sm:inline-flex">
              <BrandMark />
            </span>
            <span className="sm:hidden inline-flex">
              <BrandMark compact />
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-[13px] 2xl:text-sm font-medium text-[#475569]"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    active
                      ? 'text-[#101418] font-semibold border-[#FFD21F]'
                      : 'border-transparent hover:text-[#101418] hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('phone_number_click', 'header_whatsapp_now')}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 min-h-[44px] sm:min-h-[40px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-xs sm:text-sm tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="min-[390px]:hidden">WhatsApp</span>
              <span className="hidden min-[390px]:inline sm:hidden">{BUSINESS.phoneShort}</span>
              <span className="hidden sm:inline">WHATSAPP · {BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-slate-300 bg-white text-[#101418] hover:border-[#101418] transition-colors duration-150 shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <>
            <button
              type="button"
              aria-label="Close navigation overlay"
              onClick={() => setMobileOpen(false)}
              className="xl:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-[#101418]/40 backdrop-blur-[1px]"
            />
            <div
              id="mobile-nav-drawer"
              className="xl:hidden relative z-40 bg-white border-b border-slate-200 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain pb-20 md:pb-4"
            >
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 bg-[#F6F8FA] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#101418]">
                  <MapPin className="w-3.5 h-3.5 text-[#8A6800] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.fullAddress}</span>
                </span>
                <span className="font-semibold text-[#8A6800]">{BUSINESS.availabilityShort}</span>
              </div>

              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-3 pb-3 grid grid-cols-1 sm:grid-cols-2 gap-2 border-b border-slate-100">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'mobile_drawer_whatsapp')}
                  className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-xs sm:text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'mobile_drawer_secondary')}
                  className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-xs sm:text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS.secondaryPhoneDisplay}</span>
                </a>
              </div>

              <nav
                aria-label="Mobile Navigation"
                className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1"
              >
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.to);
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`px-3 py-3 min-h-[44px] flex items-center text-sm font-medium rounded transition-colors ${
                        active
                          ? 'bg-[#FFF9DB] text-[#101418] font-semibold'
                          : 'text-[#475569] hover:bg-[#F6F8FA] hover:text-[#101418]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  to="/faq/"
                  className={`px-3 py-3 min-h-[44px] flex items-center text-sm font-medium rounded transition-colors ${
                    isActive('/faq/')
                      ? 'bg-[#FFF9DB] text-[#101418] font-semibold'
                      : 'text-[#475569] hover:bg-[#F6F8FA] hover:text-[#101418]'
                  }`}
                >
                  FAQs
                </Link>
                <Link
                  to="/diagnostics/"
                  className={`px-3 py-3 min-h-[44px] flex items-center text-sm font-medium rounded transition-colors ${
                    isActive('/diagnostics/')
                      ? 'bg-[#FFF9DB] text-[#101418] font-semibold'
                      : 'text-[#475569] hover:bg-[#F6F8FA] hover:text-[#101418]'
                  }`}
                >
                  Pre-Dispatch Diagnostics
                </Link>
              </nav>
            </div>
          </>
        )}
      </header>

      {/* Mobile Sticky Bottom Call Bar (slim 48px action row + safe-area inset) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-lg pb-[env(safe-area-inset-bottom)]">
        <div className="h-12 flex items-stretch">
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('phone_number_click', 'mobile_sticky_whatsapp')}
            className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 px-2 bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-xs tracking-tight whitespace-nowrap tabular-nums"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={BUSINESS.secondaryPhoneHref}
            onClick={() => trackConversionEvent('phone_number_click', 'mobile_sticky_call_2')}
            className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 px-2 bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-xs tracking-tight border-l border-[#101418]/15 whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{BUSINESS.secondaryPhoneShort}</span>
          </a>
          <Link
            to="/emergency-truck-repair-brampton/"
            className="px-3 inline-flex items-center justify-center bg-white text-[#101418] font-semibold text-xs border-l border-slate-200 whitespace-nowrap shrink-0"
          >
            Emergency
          </Link>
        </div>
      </div>
    </>
  );
}
