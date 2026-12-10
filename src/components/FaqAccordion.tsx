import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../types/catalog';

interface FaqAccordionProps {
  title?: string;
  items: FaqItem[];
}

export function FaqAccordion({ title = 'Domande frequenti', items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-section-heading" className="border-t border-[#dedbd2] pt-10">
      <h2 id="faq-section-heading" className="font-editorial text-3xl font-medium text-[#171717]">
        {title}
      </h2>

      <div className="mt-6 divide-y divide-[#dedbd2] border-y border-[#dedbd2] bg-white">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-button-${idx}`;
          return (
            <div key={item.question}>
              <h3 className="font-sans">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-[#171717] transition-colors hover:bg-[#f8f6f0]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#7a5e21] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[#292929]"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
