import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, ShieldAlert } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { AC_CHARGERS, ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema, getProductSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blaupunkt AC Home EV Chargers in Nigeria — SmartCharge & EasyCharge | PHS Energy',
  description:
    'Install a Blaupunkt SmartCharge or EasyCharge 7.4kW, 11kW or 22kW AC EV wallbox in Nigeria. Monta app control, RFID access and dynamic load balancing.',
  alternates: { canonical: '/ev-chargers/ac-chargers' },
};

export default function ACChargersPage() {
  const acFaqs = ALL_FAQS.filter((f) =>
    [
      'faq-home-power',
      'faq-charge-time',
      'faq-phone-control',
      'faq-load-balancing',
      'faq-any-car',
    ].includes(f.id)
  );

  const productSchemas = AC_CHARGERS.map((item) =>
    getProductSchema({
      name: `Blaupunkt ${item.model}`,
      model: item.model,
      description: `${item.power} ${item.phase} AC EV wallbox with ${item.connection} and ${item.accessControl}. ${item.bestFor}.`,
      image: '/images/ac-wallbox.jpg',
      path: '/ev-chargers/ac-chargers',
    })
  );

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'EV Chargers', path: '/ev-chargers' },
            { name: 'AC Chargers', path: '/ev-chargers/ac-chargers' },
          ]),
          ...productSchemas,
          getFAQSchema(acFaqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'EV Chargers', href: '/ev-chargers' },
          { label: 'AC Chargers' },
        ]}
        eyebrow="Home, Estate & Workplace Wallboxes"
        title="Blaupunkt AC EV"
        accentWord="Chargers."
        directAnswer="Blaupunkt AC wallboxes (SmartCharge and EasyCharge, 7.4kW to 22kW) are the daily standard for Nigerian homes, residential estates and corporate car parks. Single-phase homes support up to 7.4kW overnight, while three-phase compounds unlock 11kW and 22kW with Monta app scheduling or RFID control."
        primaryCta={{ label: 'Request Home Charger Quote', href: '/contact?pathway=home' }}
        secondaryCta={{ label: 'Book Free Site Survey', href: '/installation' }}
      />

      {/* Visual Split Highlight */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] rounded-[28px] overflow-hidden border border-[#E3E8F0]">
            <Image
              src="/images/ac-wallbox.jpg"
              alt="Blaupunkt AC wallbox charger with illuminated blue status indicator on a residential wall"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              SmartCharge vs EasyCharge
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              Choose app-connected intelligence or simple RFID card security.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              <strong>SmartCharge</strong> connects via Wi-Fi and OCPP 1.6 to the
              Monta app so you can schedule overnight or daytime solar charging,
              monitor kWh usage, and engage dynamic load balancing to stop
              household breakers from tripping.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              <strong>EasyCharge</strong> delivers pure plug-and-tap simplicity
              with RFID card authorisation—ideal for shared residential
              compounds, staff bays and properties that prefer zero Wi-Fi
              dependency.
            </p>
          </div>
        </div>
      </section>

      {/* Model Cards */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14 border-t border-[#E3E8F0]">
        <div className="mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            Available in Nigeria · Request a Quote
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Blaupunkt AC Wallbox Lineup
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {AC_CHARGERS.map((unit) => (
            <div
              key={unit.id}
              className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono">
                  <span className="text-[#0A54E1] font-semibold uppercase tracking-wider">
                    {unit.series} Series
                  </span>
                  <span className="text-[#6B7585]">Request a quote</span>
                </div>
                <h3 className="font-display text-[21px] sm:text-[23px] font-bold text-[#0B1220]">
                  Blaupunkt {unit.model}
                </h3>
                <p className="text-[14px] text-[#4B5565] leading-relaxed">{unit.bestFor}</p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[13px]">
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Power Output</dt>
                    <dd className="font-mono font-semibold text-[#0B1220] mt-0.5 tabular-nums">
                      {unit.power}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Connection</dt>
                    <dd className="font-medium text-[#0B1220] mt-0.5">{unit.connection}</dd>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Phase Supply</dt>
                    <dd className="font-medium text-[#0B1220] mt-0.5">{unit.phase}</dd>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Access Control</dt>
                    <dd className="font-medium text-[#0B1220] mt-0.5">{unit.accessControl}</dd>
                  </div>
                </dl>

                <ul className="space-y-2 pt-2">
                  {unit.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[14px] text-[#0B1220]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0A54E1] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E3E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <Link
                  href="/contact?pathway=home"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[13px] font-semibold px-6 py-3 transition-colors"
                >
                  Request Quote
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/installation"
                  className="text-center sm:text-left py-1 text-[13px] font-semibold text-[#4B5565] hover:text-[#0B1220]"
                >
                  Survey checklist
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Honesty Box */}
        <div className="mt-10 rounded-[24px] bg-white border border-[#D4E0F7] p-6 sm:p-8 flex items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-[#0A54E1] shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-[14px] leading-relaxed text-[#4B5565]">
            <p className="font-display font-bold text-[#0B1220] text-[16px]">
              Single-phase vs three-phase &amp; vehicle onboard limit note
            </p>
            <p>
              Not every EV wallbox runs at full rated power on every Nigerian
              electricity supply. Most homes have single-phase supply (up to
              7.4kW), and many EVs cap AC intake at 7kW or 11kW. A qualified PHS
              Energy installer always checks your voltage, phase configuration,
              earthing, surge protection and load capacity before installation.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] mb-10">
          Home AC Charging FAQs
        </h2>
        <FAQAccordion items={acFaqs} defaultOpenIndex={0} />
      </section>

      <CtaBanner
        headline="Wake up to a full battery every morning."
        subtext="Schedule a free residential site survey in Lagos, Abuja, Port Harcourt or Ibadan and receive a fixed written Naira quote."
        primaryCta={{ label: 'Book Free Site Survey', href: '/contact?pathway=survey' }}
        secondaryCta={{ label: 'Read Home Charging Guide', href: '/ev-guide/charge-electric-car-at-home-nigeria' }}
      />
    </>
  );
}
