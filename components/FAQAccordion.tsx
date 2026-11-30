'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface AccordionItem {
  id?: string;
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
}

interface FAQAccordionProps {
  items: AccordionItem[];
  defaultOpenIndex?: number | null;
}

export default function FAQAccordion({
  items,
  defaultOpenIndex = 0,
}: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="border-t border-[#E3E8F0]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const numberLabel = String(idx + 1).padStart(2, '0');
        return (
          <div
            key={item.id || item.question}
            className="border-b border-[#E3E8F0]"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-6 sm:py-7 flex items-start justify-between gap-6 text-left group cursor-pointer"
            >
              <div className="flex items-baseline gap-5 sm:gap-7">
                <span className="font-mono text-[13px] font-medium text-[#6B7585] tabular-nums shrink-0">
                  {numberLabel}
                </span>
                <span className="font-display text-[17px] sm:text-[19px] font-semibold text-[#0B1220] group-hover:text-[#0A54E1] transition-colors leading-snug">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#6B7585] shrink-0 mt-1 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#0A54E1]' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="pb-7 pl-10 sm:pl-14 pr-4 sm:pr-10 space-y-4">
                    <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#4B5565]">
                      {item.answer}
                    </p>
                    {item.relatedHref && item.relatedLabel && (
                      <Link
                        href={item.relatedHref}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8] transition-colors"
                      >
                        {item.relatedLabel}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
