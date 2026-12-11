import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsappHref } from '../data/business';
import type { ServiceItem } from '../data/services';
import { MEDIA } from '../data/media';
import { trackConversionEvent } from '../lib/analytics';
import { SafeImage } from './SafeImage';

interface ServiceCardProps {
  service: ServiceItem;
  showImage?: boolean;
}

export function ServiceCard({ service, showImage = false }: ServiceCardProps) {
  const media = service.imageKey ? MEDIA[service.imageKey] : null;

  return (
    <article className="bg-white border border-slate-200 rounded-md overflow-hidden flex flex-col justify-between hover:border-[#FFD21F] hover:shadow-sm transition-all duration-150">
      <div>
        {showImage && media && (
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F8FA] border-b border-slate-200">
            <SafeImage
              src={media.src}
              alt={media.alt}
              className="w-full h-full object-cover"
              fallbackLabel={service.name}
            />
          </div>
        )}
        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="font-mono font-bold text-[#8A6800] tabular-nums">{service.number}.</span>
            <span>{service.category}</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-[#101418] leading-snug">
            <Link
              to={`/services/${service.slug}/`}
              className="hover:text-[#8A6800] transition-colors"
            >
              {service.name}
            </Link>
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
        <Link
          to={`/services/${service.slug}/`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101418] hover:text-[#8A6800] transition-colors whitespace-nowrap min-h-[44px]"
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
        <a
          href={getWhatsappHref(service.name)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent('phone_number_click', `service_card_${service.slug}_whatsapp`)
          }
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-xs transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Request Service</span>
        </a>
      </div>
    </article>
  );
}
