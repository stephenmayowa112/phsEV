import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ChargerAdvisor from '@/components/ChargerAdvisor';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blaupunkt EV Chargers in Nigeria — AC, DC Fast & Portable | PHS Energy',
  description:
    'Explore genuine Blaupunkt EV chargers in Nigeria: 7.4kW–22kW AC home wallboxes, 40kW–160kW commercial DC fast chargers (CCS2 & GB/T) and portable chargers.',
  alternates: { canonical: '/ev-chargers' },
};

const CHARGER_CATEGORIES = [
  {
    index: '01',
    title: 'AC Home & Workplace Wallboxes',
    power: '7.4kW · 11kW · 22kW',
    models: 'SmartCharge 11/22 · EasyCharge 11/22',
    bestFor: 'Overnight residential charging, gated estates and corporate car parks',
    image: '/images/ac-wallbox.jpg',
    alt: 'Blaupunkt SmartCharge AC wallbox mounted in a residential garage',
    href: '/ev-chargers/ac-chargers',
  },
  {
    index: '02',
    title: 'Commercial DC Fast Chargers',
    power: '40kW · 60kW · 160kW+ (up to 400kW)',
    models: '40kW Single · 160kW Dual · 160kW Mixed CCS2 + GB/T',
    bestFor: 'Hotels, shopping malls, fuel stations, highways and EV fleet depots',
    image: '/images/dc-fast-charger.jpg',
    alt: 'Blaupunkt commercial DC fast charger station serving an electric SUV',
    href: '/ev-chargers/dc-fast-chargers',
  },
  {
    index: '03',
    title: 'Portable EV Chargers, Cables & Adapters',
    power: '3.7kW Schuko · 11kW Red CEE · Type 2 up to 22kW',
    models: 'Portable Schuko · Portable CEE · 2m/5m/8m Cables · Adapters',
    bestFor: 'Flexible backup charging, travel and bridging imported port standards',
    image: '/images/portable-charger.jpg',
    alt: 'Blaupunkt portable EV charger and coiled Type 2 charging cable',
    href: '/ev-chargers/portable-chargers',
  },
];

const COMPARISON_ROWS = [
  {
    type: 'Portable EV Charger',
    output: '3.7kW – 11kW',
    time60: '~16 hrs (3.7kW) · ~6 hrs (11kW)',
    supply: 'Dedicated Schuko or 16A Red CEE',
    useCase: 'Travel & occasional backup',
  },
  {
    type: 'AC Home Wallbox',
    output: '7.4kW – 22kW',
    time60: '~8 hrs (7.4kW) · ~6 hrs (11kW)',
    supply: 'Single-phase or Three-phase DB',
    useCase: 'Daily home, estate & office charging',
  },
  {
    type: 'Commercial DC Fast',
    output: '40kW – 160kW+',
    time60: 'Under 1 hr (20%–80% on ≥60kW)',
    supply: 'Three-phase commercial / microgrid',
    useCase: 'Malls, hotels, filling stations & fleets',
  },
];

export default function EVChargersHubPage() {
  const chargerFaqs = ALL_FAQS.filter((f) => f.category === 'EV Chargers').slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'EV Chargers', path: '/ev-chargers' },
          ]),
          getFAQSchema(chargerFaqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'EV Chargers' }]}
        eyebrow="Blaupunkt EV Charging Portfolio"
        title="Blaupunkt EV Chargers in"
        accentWord="Nigeria."
        directAnswer="PHS Energy supplies the complete genuine Blaupunkt EV charging range in Nigeria—from 3.7kW portable cables and 7.4kW–22kW AC home wallboxes to 40kW–160kW+ commercial DC fast chargers supporting Type 2, CCS2 and GB/T vehicles, with certified local installation."
        primaryCta={{ label: 'Request a Quote', href: '/contact' }}
        secondaryCta={{ label: 'Book Free Site Survey', href: '/installation' }}
      />

      {/* Category Cards */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CHARGER_CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_44px_rgba(10,84,225,0.12)] hover:border-[#C8D9F8]"
            >
              <div className="relative h-56 w-full bg-[#0B1220] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[12px] font-mono text-[#6B7585]">
                    <span>{cat.index}</span>
                    <span className="text-[#0A54E1] font-medium">{cat.power}</span>
                  </div>
                  <h2 className="font-display text-[21px] font-bold text-[#0B1220] group-hover:text-[#0A54E1] transition-colors">
                    {cat.title}
                  </h2>
                  <p className="text-[13px] font-medium text-[#0B1220]">{cat.models}</p>
                  <p className="text-[14px] leading-relaxed text-[#4B5565]">{cat.bestFor}</p>
                </div>
                <span className="pt-4 border-t border-[#E3E8F0] inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0A54E1]">
                  View specifications
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Comparison Section: Cards on Mobile, Table on Tablet/Desktop */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-14 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-7 sm:mb-8">
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            At-a-Glance Comparison
          </p>
          <h2 className="font-display text-[24px] sm:text-[34px] lg:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Charging speed across a typical 60kWh electric car.
          </h2>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-4">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.type}
              className="rounded-[22px] bg-[#F1F4F9] border border-[#E3E8F0] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-[17px] font-bold text-[#0B1220]">
                  {row.type}
                </h3>
                <span className="font-mono text-[13px] font-semibold text-[#0A54E1] tabular-nums">
                  {row.output}
                </span>
              </div>
              <dl className="space-y-2 text-[13px] border-t border-[#E3E8F0] pt-3">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B7585]">60kWh Time</dt>
                  <dd className="text-[#0B1220] font-medium text-right tabular-nums">
                    {row.time60}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B7585]">Supply</dt>
                  <dd className="text-[#4B5565] text-right">{row.supply}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B7585]">Best For</dt>
                  <dd className="text-[#4B5565] text-right">{row.useCase}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-[24px] border border-[#E3E8F0]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F1F4F9] text-[12px] font-semibold uppercase tracking-[0.1em] text-[#6B7585]">
                <th className="py-4 px-6">Charger Type</th>
                <th className="py-4 px-6">Power Output</th>
                <th className="py-4 px-6">Typical 60kWh Charge Time</th>
                <th className="py-4 px-6">Electrical Supply</th>
                <th className="py-4 px-6">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E8F0] text-[14px] text-[#0B1220]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.type} className="bg-white hover:bg-[#F8FAFD] transition-colors">
                  <td className="py-4 px-6 font-semibold">{row.type}</td>
                  <td className="py-4 px-6 font-mono text-[#0A54E1] tabular-nums">{row.output}</td>
                  <td className="py-4 px-6 tabular-nums">{row.time60}</td>
                  <td className="py-4 px-6 text-[#4B5565]">{row.supply}</td>
                  <td className="py-4 px-6 text-[#4B5565]">{row.useCase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-[#6B7585]">
          Actual charging speed depends on your vehicle&apos;s onboard AC/DC limit,
          battery state of charge, and site electrical capacity verified by a
          qualified PHS Energy installer.
        </p>
      </section>

      {/* Interactive Advisor */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14">
        <ChargerAdvisor />
      </section>

      {/* FAQs */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] mb-10">
          EV Charger FAQs
        </h2>
        <FAQAccordion items={chargerFaqs} defaultOpenIndex={0} />
      </section>

      <CtaBanner
        headline="Not sure which Blaupunkt charger fits your EV?"
        subtext="Tell us your vehicle model and city—our Lagos and Abuja engineers will recommend the safest AC, DC or portable setup."
        primaryCta={{ label: 'Check Compatibility', href: '/contact?pathway=compatibility' }}
        secondaryCta={{ label: 'Book Free Site Survey', href: '/installation' }}
      />
    </>
  );
}
