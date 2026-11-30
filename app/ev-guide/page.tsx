import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { GUIDE_ARTICLES, KNOWLEDGE_PILLARS_ROADMAP } from '@/lib/data';
import { getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'The Complete 2026 Guide to EV Charging in Nigeria | PHS Energy',
  description:
    'Authoritative Nigerian EV Knowledge Centre: 0% import duty, home wallboxes, Type 2 vs CCS2 vs GB/T, solar and generator charging, commercial EV stations and JuiceBox power stations.',
  alternates: { canonical: '/ev-guide' },
};

const PILLAR_OVERVIEW = [
  {
    num: '01',
    title: '2026 Nigerian EV Policy & Market Facts',
    body: 'Electric vehicles became VAT exempt in Nigeria in 2024 and EV import duty dropped from 5% to 0% in 2026—supporting Nigeria’s long-term ambition of 60% EVs by 2050. With roughly 48 public charging stations nationwide by the end of 2025, private home wallboxes and commercial OCPP hubs are essential.',
  },
  {
    num: '02',
    title: 'Home AC vs Commercial DC Speeds',
    body: 'On a typical 60kWh EV battery, a 3.7kW portable charger takes ~16 hours, a 7.4kW single-phase home wallbox takes ~8 hours, an 11kW three-phase wallbox takes ~6 hours, and a ≥60kW DC fast charger delivers 20% to 80% in under an hour.',
  },
  {
    num: '03',
    title: 'Connectors: Type 2, CCS2 & GB/T',
    body: 'European, Korean and GCC-spec vehicles use Type 2 (AC) and CCS2 (DC). Direct Chinese EV imports (such as domestic-spec BYD, Geely or Chery models) commonly use GB/T—making Mixed CCS2 + GB/T commercial stations and verified home port checks vital in Nigeria.',
  },
  {
    num: '04',
    title: 'Charging with NEPA, Solar & Generators',
    body: 'Certified wallboxes pause safely if grid power drops and resume when supply returns. Daytime solar-hybrid charging is the quietest and lowest-cost method; generator charging requires a properly sized, well-earthed clean-output generator and lowered current limits.',
  },
];

export default function EVGuideHubPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Nigeria EV Guide', path: '/ev-guide' },
        ])}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Nigeria EV Guide' }]}
        eyebrow="Nigeria EV Knowledge Centre · Updated November 2026"
        title="The Complete Guide to EV Charging in"
        accentWord="Nigeria."
        directAnswer="Everything Nigerian EV buyers, homeowners, estate managers and commercial investors need to know in 2026—covering 0% EV import duty, Type 2 vs CCS2 vs GB/T connectors, single-phase vs three-phase home installation, solar and generator charging, commercial DC business setup, and LiFePO4 backup power."
        primaryCta={{ label: 'Ask an EV Engineer', href: '/contact?pathway=compatibility' }}
        secondaryCta={{ label: 'Browse 23 FAQs', href: '/faq' }}
      />

      {/* Executive Pillar Summary */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLAR_OVERVIEW.map((item) => (
            <div
              key={item.num}
              className="rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-7 sm:p-8 space-y-3"
            >
              <span className="font-mono text-[13px] font-semibold text-[#0A54E1]">
                {item.num}
              </span>
              <h2 className="font-display text-[20px] font-bold text-[#0B1220]">
                {item.title}
              </h2>
              <p className="text-[14px] leading-[1.7] text-[#4B5565]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* All 8 Published AEO Articles */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            In-Depth Published Guides
          </p>
          <h2 className="font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#0B1220]">
            8 Essential Guides for Nigerian EV Owners &amp; Operators
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDE_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/ev-guide/${article.slug}`}
              className="group rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8D9F8] hover:shadow-[0_20px_40px_rgba(10,84,225,0.10)]"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6B7585]">
                  <BookOpen className="w-3.5 h-3.5 text-[#0A54E1]" />
                  <span>{article.pillar}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                  <span>·</span>
                  <span>{article.updatedLabel}</span>
                </div>
                <h3 className="font-display text-[21px] font-bold text-[#0B1220] group-hover:text-[#0A54E1] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4B5565]">
                  {article.directAnswer}
                </p>
              </div>
              <span className="mt-6 pt-4 border-t border-[#E3E8F0] inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0A54E1]">
                Read full guide
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 30-Article 6-Pillar Knowledge Centre Roadmap */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            PHS Energy Editorial Index
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            30-Topic Nigerian EV &amp; Backup Power Curriculum
          </h2>
          <p className="mt-3 text-[15px] text-[#4B5565]">
            Our engineering team publishes practical, Nigeria-specific answers
            across six core pillars. Need immediate advice on any topic below?
            Contact our technical desk directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {KNOWLEDGE_PILLARS_ROADMAP.map((group) => (
            <div
              key={group.pillar}
              className="rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 space-y-4"
            >
              <h3 className="font-display text-[16px] font-bold text-[#0B1220]">
                {group.pillar}
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#4B5565]">
                {group.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2 leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A54E1] shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        headline="Have a specific Nigerian EV question?"
        subtext="Whether you are importing a BYD to Lagos, sizing a solar-EV system in Abuja, or planning a filling station DC hub, our engineers are ready to advise."
        primaryCta={{ label: 'Speak With an Engineer', href: '/contact' }}
        secondaryCta={{ label: 'Explore Blaupunkt Chargers', href: '/ev-chargers' }}
      />
    </>
  );
}
