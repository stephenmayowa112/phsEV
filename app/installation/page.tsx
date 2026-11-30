import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import PowerDiagram from '@/components/PowerDiagram';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { CITY_COVERAGE, ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema, getServiceSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'EV Charger Installation & Free Site Survey in Lagos, Abuja & Nigeria | PHS Energy',
  description:
    'Certified Blaupunkt EV charger installation in Nigeria. Free electrical site surveys covering single/three-phase power, earthing, RCBO/SPD protection, solar and generators.',
  alternates: { canonical: '/installation' },
};

const SURVEY_CHECKLIST = [
  'Single-phase vs three-phase supply verification and incoming main breaker rating',
  'Earthing resistance measurement and neutral-earth bonding check (critical for Nigerian grids & generators)',
  'Voltage stability inspection and dedicated Surge Protection Device (SPD) & RCBO sizing',
  'Distribution board spare-way check and armoured cable routing distance to parking bay',
  'Hybrid solar inverter & backup generator compatibility review (with safe amperage caps)',
  'Vehicle charging port confirmation (Type 2, CCS2, Type 1 or GB/T) and onboard AC limit',
];

export default function InstallationPage() {
  const installFaqs = ALL_FAQS.filter((f) =>
    ['faq-nepa-cut', 'faq-generator', 'faq-solar', 'faq-install-cost', 'faq-load-balancing'].includes(
      f.id
    )
  );

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Installation & Survey', path: '/installation' },
          ]),
          getServiceSchema(),
          getFAQSchema(installFaqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Installation & Survey' }]}
        eyebrow="Certified Nigerian Electrical Engineering"
        title="EV Charger Installation &"
        accentWord="Free Site Survey."
        directAnswer="PHS Energy provides certified Blaupunkt EV charger installation across Lagos, Abuja, Port Harcourt, Ibadan and nationwide commercial sites. Every project begins with a thorough electrical site survey—inspecting phase configuration, earthing, surge protection, load balancing, solar inverters and generators before issuing a fixed written quote."
        primaryCta={{ label: 'Book a Free Site Survey', href: '/contact?pathway=survey' }}
        secondaryCta={{ label: 'Compare AC Wallboxes', href: '/ev-chargers/ac-chargers' }}
      />

      {/* Hybrid Power Architecture Diagram */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <PowerDiagram />
      </section>

      {/* Free Site Survey Checklist */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14 border-t border-[#E3E8F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              Safety Before Speed
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              What our engineers inspect during your free site survey.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              No two Nigerian properties share identical wiring. Checking every
              electrical parameter up front ensures your Blaupunkt wallbox or DC
              station runs reliably through DISCO switches, solar generation and
              estate backup without nuisance faults.
            </p>
            <div className="pt-2">
              <Link
                href="/contact?pathway=survey"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-7 py-3.5 transition-colors"
              >
                Schedule Your Survey
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-7 sm:p-10 space-y-4">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A54E1] pb-2 border-b border-[#E3E8F0]">
              <ShieldCheck className="w-4 h-4" />
              6-Point Nigerian Site Assessment Checklist
            </div>
            <ul className="space-y-4">
              {SURVEY_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] text-[#0B1220] leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0A54E1] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Nigerian City Coverage Grid */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            Local Coverage Across Nigeria
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Regional engineering teams &amp; survey lead times.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CITY_COVERAGE.map((city) => (
            <div
              key={city.city}
              className="rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-7 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#0A54E1]" />
                  <h3 className="font-display text-[21px] font-bold text-[#0B1220]">
                    {city.city}
                  </h3>
                </div>
                <span className="font-mono text-[12px] text-[#0A54E1] font-medium">
                  Survey: {city.surveyLeadTime}
                </span>
              </div>
              <p className="text-[13px] font-medium text-[#0B1220]">{city.areas}</p>
              <p className="text-[14px] leading-relaxed text-[#4B5565]">{city.gridContext}</p>
              <p className="text-[13px] text-[#4B5565] pt-3 border-t border-[#E3E8F0]">
                <strong className="text-[#0B1220]">Common deployment:</strong> {city.commonInstall}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] mb-10">
          Power, Solar, Generator &amp; Installation FAQs
        </h2>
        <FAQAccordion items={installFaqs} defaultOpenIndex={0} />
      </section>

      <CtaBanner
        headline="Get a fixed written installation quote after a free survey."
        subtext="Our certified electricians cover Victoria Island, Ikoyi, Lekki, Ikeja, Maitama, Asokoro, Wuse, GRA Port Harcourt, Bodija and commercial hubs nationwide."
        primaryCta={{ label: 'Book Free Site Survey', href: '/contact?pathway=survey' }}
        secondaryCta={{ label: 'Read Generator & Solar Guides', href: '/ev-guide' }}
      />
    </>
  );
}
