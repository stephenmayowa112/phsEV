import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Building2, Coins, Activity, ShieldCheck, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import IndustryTabs from '@/components/IndustryTabs';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { INDUSTRY_SOLUTIONS } from '@/lib/data';
import { getBreadcrumbSchema, getServiceSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Commercial EV Charging Solutions in Nigeria — Hotels, Malls, Fleets | PHS Energy',
  description:
    'Deploy revenue-ready Blaupunkt AC and 40kW–160kW DC fast charging stations (CCS2 + GB/T) with OCPP billing for Nigerian hotels, malls, filling stations and fleets.',
  alternates: { canonical: '/business' },
};

const COMMERCIAL_PILLARS = [
  {
    icon: Coins,
    title: 'OCPP 1.6 / 2.0 Monetisation',
    description:
      'Connect Blaupunkt SmartCharge AC and 40kW–160kW DC stations to open billing software to charge per kWh, per session, or issue VIP RFID cards.',
  },
  {
    icon: Activity,
    title: 'Dynamic Load Balancing',
    description:
      'Protect existing hotel, mall or office transformers by sharing available three-phase capacity automatically across multiple active EVs.',
  },
  {
    icon: Building2,
    title: 'CCS2 + GB/T Dual Compatibility',
    description:
      'Capture 100% of Lagos and Abuja EV traffic—serving European, Korean and Chinese import EVs directly without adapter friction.',
  },
  {
    icon: ShieldCheck,
    title: 'Turnkey Engineering & Local Spares',
    description:
      'Backed by PHS (Pro Hands Supplies) logistics: site load study, civil pads, installation, commissioning, remote telemetry and local spare parts.',
  },
];

export default function BusinessPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'For Business', path: '/business' },
          ]),
          getServiceSchema(),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'For Business' }]}
        eyebrow="Commercial, Hospitality, Retail & Fleet Charging"
        title="Commercial EV Charging for"
        accentWord="Nigerian Businesses."
        directAnswer="PHS Energy partners with Nigerian hotels, shopping malls, filling stations, residential estates, corporate offices, fleet operators and government institutions to design, supply and commission turnkey Blaupunkt AC and 40kW–160kW DC fast charging stations—with OCPP billing and local engineering support."
        primaryCta={{ label: 'Request Commercial Assessment', href: '/contact?pathway=commercial' }}
        secondaryCta={{ label: 'Explore DC Fast Chargers', href: '/ev-chargers/dc-fast-chargers' }}
      />

      {/* Market Opportunity Banner */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] rounded-[28px] overflow-hidden border border-[#E3E8F0]">
            <Image
              src="/images/ev-commercial-hub.jpg"
              alt="Upscale Nigerian commercial plaza with Blaupunkt DC fast charging hub"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              2026 Nigerian First-Mover Window
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              ~48 public stations nationwide — while EV imports move to 0% duty.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              Nigeria exempted electric vehicles from VAT in 2024 and reduced EV
              import duty from 5% to 0% in 2026 on its path toward 60% EVs by
              2050. Yet public charging infrastructure remains scarce outside
              isolated Lagos and Abuja pockets.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              Installing Blaupunkt commercial chargers today attracts affluent
              EV drivers, extends shopping and dining dwell time, lowers fleet
              operating cost per kilometre, and establishes recurring charging
              revenue.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Commercial Capabilities */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14 border-t border-[#E3E8F0]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMMERCIAL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-7 space-y-3"
              >
                <Icon className="w-5 h-5 text-[#0A54E1]" />
                <h3 className="font-display text-[17px] font-bold text-[#0B1220]">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4B5565]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Industry Solutions */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            Sector Blueprints
          </p>
          <h2 className="font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Solutions tailored to your property or fleet.
          </h2>
        </div>
        <IndustryTabs solutions={INDUSTRY_SOLUTIONS} />
      </section>

      {/* Turnkey Delivery Steps */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            End-to-End Commercial Delivery
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            From feasibility study to live OCPP billing.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            ['01', 'Site & Load Feasibility', 'Transformer capacity, three-phase feed, bay layout and traffic study.'],
            ['02', 'Hardware Specification', 'Matching 22kW AC, 40kW Single or 160kW Mixed CCS2 + GB/T stations.'],
            ['03', 'Civil & Electrical Works', 'Armoured cabling, earthing, SPD/RCBO switchgear, plinths and commissioning.'],
            ['04', 'OCPP Billing & SLA', 'Payment software onboarding, operator training and local PHS maintenance.'],
          ].map(([num, title, desc]) => (
            <div
              key={num}
              className="rounded-[22px] sm:rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 sm:p-7 space-y-3"
            >
              <span className="font-mono text-[13px] font-semibold text-[#0A54E1]">{num}</span>
              <h3 className="font-display text-[17px] font-bold text-[#0B1220]">{title}</h3>
              <p className="text-[14px] leading-relaxed text-[#4B5565]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/ev-guide/start-ev-charging-business-nigeria"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
          >
            Read our full guide: How to Start an EV Charging Business in Nigeria
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CtaBanner
        headline="Plan your commercial EV charging deployment with PHS Energy."
        subtext="Request a commercial site feasibility review and tailored Blaupunkt hardware proposal for Lagos, Abuja, Port Harcourt or any Nigerian corridor."
        primaryCta={{ label: 'Request Commercial Assessment', href: '/contact?pathway=commercial' }}
        secondaryCta={{ label: 'See DC Hardware Specs', href: '/ev-chargers/dc-fast-chargers' }}
      />
    </>
  );
}
