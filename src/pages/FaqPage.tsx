import { useState } from 'react';
import { Search, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { FAQS } from '../data/faqs';
import { usePageSeo } from '../lib/seo';
import { trackConversionEvent } from '../lib/analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionBanner } from '../components/ConversionBanner';

export function FaqPage() {
  const [query, setQuery] = useState('');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq/' },
  ];

  usePageSeo({
    title: 'Frequently Asked Questions | Mobile Truck Repair Brampton | SRSS Truck and Trailer INC',
    description:
      'Answers to 14 common questions about SRSS Truck and Trailer INC 24/7 mobile truck repair, tyre puncture repair, emergency roadside assistance, scheduled maintenance, fleet enquiries, and Brampton/GTA service areas.',
    canonicalPath: '/faq/',
    breadcrumbs,
    faqs: FAQS,
  });

  const filtered = query.trim()
    ? FAQS.filter(
        (item) =>
          item.question.toLowerCase().includes(query.toLowerCase()) ||
          item.answer.toLowerCase().includes(query.toLowerCase())
      )
    : FAQS;

  return (
    <div>
      <section className="py-12 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold tracking-wider text-[#8A6800]">
              {BUSINESS.name} · Frequently Asked Questions
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101418] leading-[1.04]">
              MOBILE TRUCK &amp; TRAILER REPAIR FAQS.
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Accurate, practical answers regarding our 24/7 availability, 156 Mill St S Brampton location, roadside safety limitations, trailer service, and scheduled fleet maintenance.
            </p>

            <div className="pt-2 max-w-md relative">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 mt-1"
                aria-hidden="true"
              />
              <label htmlFor="faq-search" className="sr-only">
                Search questions
              </label>
              <input
                id="faq-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter questions (e.g., trailer, fleet, 24/7, tyre)..."
                className="w-full pl-10 pr-4 py-3 min-h-[44px] rounded bg-[#F6F8FA] border border-slate-300 text-base sm:text-sm text-[#101418] placeholder:text-[#64748B] focus:border-[#FFD21F] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <FaqAccordion items={filtered} defaultOpenIndex={0} />
          ) : (
            <div className="p-8 rounded bg-[#F6F8FA] border border-slate-200 text-center space-y-4">
              <p className="text-[#101418] font-semibold">
                No questions matched &ldquo;{query}&rdquo;.
              </p>
              <p className="text-sm text-[#475569]">
                Call our team directly 24/7 for answers specific to your truck, trailer, or location.
              </p>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap justify-center gap-3">
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('phone_number_click', 'faq_no_match_whatsapp')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WHATSAPP {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('phone_number_click', 'faq_no_match_call_2')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded bg-[#FFD21F] hover:bg-[#EAC014] text-[#101418] font-bold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>CALL {BUSINESS.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <ConversionBanner trackingLabel="faq_bottom_cta" />
    </div>
  );
}
