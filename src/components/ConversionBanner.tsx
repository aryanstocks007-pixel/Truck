import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { trackConversionEvent } from '../lib/analytics';

interface ConversionBannerProps {
  headline?: string;
  description?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  trackingLabel?: string;
}

export function ConversionBanner({
  headline = "KEEP YOUR TRUCK MOVING. WE'RE AVAILABLE 24/7.",
  description = 'Contact SRSS Truck and Trailer INC at 156 Mill St S, Brampton, Ontario for emergency roadside assistance, tyre puncture repair, scheduled on-site maintenance, or commercial fleet support.',
  secondaryLabel = 'Book a Service Call',
  secondaryTo = '/contact/',
  trackingLabel = 'cta_banner_call',
}: ConversionBannerProps) {
  return (
    <section className="bg-[#FFFBEB] border-y border-[#FDE047]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold tracking-wider text-[#8A6800]">
            {BUSINESS.tagline}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101418] leading-tight">
            {headline}
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="w-full lg:w-auto grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 shrink-0">
          <a
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('phone_number_click', `${trackingLabel}_whatsapp`)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap tabular-nums"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WHATSAPP · {BUSINESS.phoneShort}</span>
          </a>
          <a
            href={BUSINESS.secondaryPhoneHref}
            onClick={() => trackConversionEvent('phone_number_click', `${trackingLabel}_2`)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tracking-wide transition-colors duration-150 whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>CALL {BUSINESS.secondaryPhoneShort}</span>
          </a>
          <Link
            to={secondaryTo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded bg-white border border-slate-300 hover:border-[#101418] text-[#101418] font-semibold text-sm transition-colors duration-150 whitespace-nowrap"
          >
            <span>{secondaryLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
