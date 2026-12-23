import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqEntry[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-4 sm:py-5 px-2 flex items-center justify-between gap-4 text-left hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2F6B26]"
            >
              <span className="font-display font-bold text-base sm:text-lg text-neutral-900">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#2F6B26] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-2 pb-5 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl animate-reveal">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
