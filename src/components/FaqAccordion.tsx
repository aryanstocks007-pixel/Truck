import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqAccordionProps {
  items: { id?: string; question: string; answer: string }[];
  defaultOpenIndex?: number | null;
}

export function FaqAccordion({ items, defaultOpenIndex = 0 }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.id ?? item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 sm:gap-6 group min-h-[56px]"
            >
              <span className="text-base sm:text-lg font-semibold text-[#101418] group-hover:text-[#8A6800] transition-colors duration-150">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#8A6800] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-0 sm:pr-8 text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
