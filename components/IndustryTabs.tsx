'use client';

import { useState } from 'react';
import Link from 'next/link';
import { m, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Cpu, Zap } from 'lucide-react';
import type { IndustrySolution } from '@/lib/data';

interface IndustryTabsProps {
  solutions: IndustrySolution[];
}

export default function IndustryTabs({ solutions }: IndustryTabsProps) {
  const [activeId, setActiveId] = useState(solutions[0].id);
  const current = solutions.find((s) => s.id === activeId) || solutions[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Horizontal swipe rail on mobile, clean wrapped tabs on sm+ */}
      <div
        role="tablist"
        aria-label="Industries served by PHS Energy"
        className="flex overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 snap-x"
      >
        {solutions.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveId(item.id)}
              className={`shrink-0 whitespace-nowrap snap-start min-h-[42px] rounded-full px-5 py-2.5 text-[13px] sm:text-[14px] font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-[#0A54E1] text-white shadow-[0_8px_20px_rgba(10,84,225,0.22)]'
                  : 'bg-[#F1F4F9] text-[#4B5565] hover:text-[#0B1220] hover:bg-[#E7EEF8]'
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Active Sector Panel */}
      <AnimatePresence mode="wait">
        <m.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] p-6 sm:p-10 lg:p-12 border border-[#E3E8F0]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
                Tailored Nigerian Deployment
              </p>
              <h3 className="font-display text-[24px] sm:text-[32px] lg:text-[34px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
                {current.title}
              </h3>
              <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#4B5565]">
                {current.summary}
              </p>

              <ul className="space-y-3 pt-1 sm:pt-2">
                {current.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-[14px] sm:text-[15px] text-[#0B1220]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0A54E1] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  href={`/contact?pathway=${current.id === 'residential' ? 'home' : 'commercial'}`}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-7 py-3.5 transition-all hover:-translate-y-0.5 shadow-[0_10px_24px_rgba(10,84,225,0.24)]"
                >
                  {current.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={current.productHref}
                  className="text-center sm:text-left py-2 text-[14px] font-semibold text-[#0B1220] hover:text-[#0A54E1] transition-colors"
                >
                  View recommended hardware
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-[20px] sm:rounded-[22px] bg-white p-5 sm:p-6 border border-[#E3E8F0]">
                <div className="flex items-center gap-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A54E1] mb-2">
                  <Cpu className="w-4 h-4 shrink-0" />
                  Recommended Hardware
                </div>
                <p className="font-display text-[16px] sm:text-[17px] font-bold text-[#0B1220]">
                  {current.recommendedHardware}
                </p>
              </div>

              <div className="rounded-[20px] sm:rounded-[22px] bg-white p-5 sm:p-6 border border-[#E3E8F0]">
                <div className="flex items-center gap-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0B1220] mb-2">
                  <Zap className="w-4 h-4 text-[#0A54E1] shrink-0" />
                  Site &amp; Electrical Note
                </div>
                <p className="text-[14px] leading-relaxed text-[#4B5565]">
                  {current.electricalNote}
                </p>
              </div>
            </div>
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
