import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Globe2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { DC_CHARGERS, ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema, getProductSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Commercial DC Fast Chargers in Nigeria (40kW–160kW CCS2 & GB/T) | PHS Energy',
  description:
    'Blaupunkt commercial DC fast chargers in Nigeria: 40kW Single, 160kW Dual CCS2 and 160kW Mixed CCS2 + GB/T stations with IP55 enclosures and OCPP billing.',
  alternates: { canonical: '/ev-chargers/dc-fast-chargers' },
};

export default function DCFastChargersPage() {
  const dcFaqs = ALL_FAQS.filter((f) =>
    ['faq-ac-vs-dc', 'faq-which-plug', 'faq-commercial-revenue', 'faq-warranty'].includes(
      f.id
    )
  );

  const productSchemas = DC_CHARGERS.map((item) =>
    getProductSchema({
      name: `Blaupunkt ${item.model}`,
      model: item.model,
      description: `${item.powerRange} commercial DC fast charger (${item.connectors}, ${item.voltage}, ${item.enclosure}). ${item.bestFor}.`,
      image: '/images/dc-fast-charger.jpg',
      path: '/ev-chargers/dc-fast-chargers',
    })
  );

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'EV Chargers', path: '/ev-chargers' },
            { name: 'DC Fast Chargers', path: '/ev-chargers/dc-fast-chargers' },
          ]),
          ...productSchemas,
          getFAQSchema(dcFaqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'EV Chargers', href: '/ev-chargers' },
          { label: 'DC Fast Chargers' },
        ]}
        eyebrow="Commercial, Public & Fleet Rapid Charging"
        title="Blaupunkt DC Fast"
        accentWord="Chargers."
        directAnswer="Blaupunkt commercial DC fast chargers (30kW to 160kW+, scalable up to 400kW) deliver rapid 20% to 80% charging in under an hour for Nigerian hotels, malls, filling stations and EV fleets. Available in CCS2 and Mixed CCS2 + GB/T configurations with IP55 weatherproof cabinets and OCPP payment readiness."
        primaryCta={{ label: 'Request Commercial Assessment', href: '/contact?pathway=commercial' }}
        secondaryCta={{ label: 'View Business Solutions', href: '/business' }}
      />

      {/* Hero Split Visual: Why Mixed CCS2 + GB/T Matters in Nigeria */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] rounded-[28px] overflow-hidden border border-[#E3E8F0]">
            <Image
              src="/images/ev-commercial-hub.jpg"
              alt="Commercial Blaupunkt DC fast charging hub serving electric SUVs at a Nigerian hotel plaza"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              <Globe2 className="w-4 h-4" />
              Built for Nigeria&apos;s Mixed EV Fleet
            </div>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              Serve both European CCS2 and Chinese GB/T EVs from one cabinet.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              With Nigeria&apos;s 0% EV import duty in 2026, direct imports from
              Chinese brands (BYD, Geely, Chery) share the road with European
              and Korean models. A CCS2-only public station leaves revenue on
              the table.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              Blaupunkt&apos;s <strong>160kW DC Mixed</strong> unit pairs a
              native CCS2 gun and a native GB/T gun with 150V–1000V wide-voltage
              support—eliminating risky third-party DC adapters and maximising
              bay utilisation.
            </p>
          </div>
        </div>
      </section>

      {/* DC Models Grid */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14 border-t border-[#E3E8F0]">
        <div className="mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            Commercial DC Lineup · OCPP Compliant
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Compare Blaupunkt DC Fast Charging Stations
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {DC_CHARGERS.map((unit) => (
            <div
              key={unit.id}
              className="rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[12px] font-mono">
                  <span className="text-[#0A54E1] font-semibold">{unit.powerRange}</span>
                  <span className="text-[#6B7585]">{unit.enclosure}</span>
                </div>
                <h3 className="font-display text-[22px] font-bold text-[#0B1220]">
                  Blaupunkt {unit.model}
                </h3>
                <p className="text-[14px] text-[#4B5565] leading-relaxed">{unit.bestFor}</p>

                <dl className="grid grid-cols-2 gap-3 text-[13px]">
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Connectors</dt>
                    <dd className="font-mono font-semibold text-[#0B1220] mt-0.5">
                      {unit.connectors}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Voltage</dt>
                    <dd className="font-mono font-semibold text-[#0B1220] mt-0.5 tabular-nums">
                      {unit.voltage}
                    </dd>
                  </div>
                </dl>

                <ul className="space-y-2.5 pt-2">
                  {unit.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-[14px] text-[#0B1220]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0A54E1] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E3E8F0]">
                <Link
                  href="/contact?pathway=commercial"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[13px] font-semibold px-6 py-3.5 transition-colors"
                >
                  Request Commercial Quote
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] mb-10">
          Commercial DC Fast Charging FAQs
        </h2>
        <FAQAccordion items={dcFaqs} defaultOpenIndex={0} />
      </section>

      <CtaBanner
        headline="Turn your car park or forecourt into an EV charging hub."
        subtext="PHS Energy handles site load feasibility, transformer coordination, Blaupunkt DC supply, OCPP billing setup and ongoing Nigerian technical maintenance."
        primaryCta={{ label: 'Request Commercial Assessment', href: '/contact?pathway=commercial' }}
        secondaryCta={{ label: 'Read EV Business Guide', href: '/ev-guide/start-ev-charging-business-nigeria' }}
      />
    </>
  );
}
