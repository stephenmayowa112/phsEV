'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import type { FAQItem } from '@/lib/data';
import FAQAccordion from '@/components/FAQAccordion';

const CATEGORIES: ('All' | FAQItem['category'])[] = [
  'All',
  'Blaupunkt & PHS Energy',
  'EV Chargers',
  'Power & Backup',
  'Power Stations',
  'Costs & Buying',
];

export default function FAQSearchClient({ faqs }: { faqs: FAQItem[] }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FAQItem['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [faqs, query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search & Category Controls */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#6B7585] absolute left-5 top-1/2 -translate-y-1/2" />
          <label htmlFor="faq-search-input" className="sr-only">
            Search frequently asked questions
          </label>
          <input
            id="faq-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search EV chargers, GB/T, generators, solar or JuiceBox..."
            className="w-full rounded-full bg-[#F1F4F9] border border-[#E3E8F0] focus:border-[#0A54E1] focus:bg-white pl-12 pr-5 py-3.5 text-[15px] text-[#0B1220] placeholder:text-[#6B7585] focus:outline-none transition-colors"
          />
        </div>

        <div className="flex overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 snap-x">
          {CATEGORIES.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap snap-start min-h-[40px] rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0A54E1] text-white'
                    : 'bg-[#F1F4F9] text-[#4B5565] hover:text-[#0B1220]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[13px] text-[#6B7585] font-mono tabular-nums">
        Showing {filtered.length} of {faqs.length} answers
      </p>

      {filtered.length > 0 ? (
        <FAQAccordion items={filtered} defaultOpenIndex={0} />
      ) : (
        <div className="rounded-[24px] bg-[#F1F4F9] p-10 text-center space-y-2">
          <p className="font-display text-[18px] font-semibold text-[#0B1220]">
            No exact matches for &ldquo;{query}&rdquo;
          </p>
          <p className="text-[14px] text-[#4B5565]">
            Clear your filter or message our Lagos &amp; Abuja technical engineers directly.
          </p>
        </div>
      )}
    </div>
  );
}
