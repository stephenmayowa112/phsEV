import type { Metadata } from 'next';
import Image from 'next/image';
import { ShieldCheck, Truck, Wrench, Award } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { getBreadcrumbSchema, getLocalBusinessSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About PHS Energy — Official Blaupunkt EV Distributor in Nigeria',
  description:
    'PHS Energy, part of PHS (Pro Hands Supplies), is the official distributor of Blaupunkt EV chargers and JuiceBox portable power stations in Nigeria.',
  alternates: { canonical: '/about' },
};

const HERITAGE_CARDS = [
  {
    icon: Award,
    title: 'Blaupunkt Heritage Since 1924',
    text: 'Founded in Berlin in 1924, Blaupunkt’s iconic blue dot represents a century of German automotive quality testing—now applied across certified AC wallboxes, commercial DC fast chargers and LiFePO4 power stations.',
  },
  {
    icon: Truck,
    title: 'Backed by PHS (Pro Hands Supplies)',
    text: 'PHS Energy operates on the established import logistics, local warehousing and corporate procurement backbone of PHS (Pro Hands Supplies)—ensuring reliable stock availability across Nigeria.',
  },
  {
    icon: Wrench,
    title: 'Certified Local Engineering',
    text: 'We do not just ship boxes. Our electricians conduct physical site surveys, verify earthing and phase capacity, configure dynamic load balancing, and commission OCPP billing networks.',
  },
  {
    icon: ShieldCheck,
    title: 'Verifiable Local Warranty',
    text: 'Every unit supplied through PHS Energy is authentic, manufacturer-warranted hardware supported in Nigeria—eliminating grey-import failures and overseas return headaches.',
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About PHS Energy', path: '/about' },
          ]),
          getLocalBusinessSchema(),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About PHS Energy' }]}
        eyebrow="Official Nigerian Distributor"
        title="German EV Engineering,"
        accentWord="Delivered in Nigeria."
        directAnswer="PHS Energy is the official distributor of Blaupunkt EV chargers and JuiceBox portable power stations in Nigeria. Operating as part of PHS (Pro Hands Supplies), we bridge a century of German automotive engineering (Berlin 1924) with local stock, certified installation and responsive nationwide technical support."
        primaryCta={{ label: 'Speak With Our Team', href: '/contact' }}
        secondaryCta={{ label: 'Explore Products', href: '/ev-chargers' }}
      />

      {/* Story Split */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] rounded-[28px] overflow-hidden border border-[#E3E8F0]">
            <Image
              src="/images/ev-hero-lagos.jpg"
              alt="Electric SUV charging at a Blaupunkt wallbox outside a residence in Lagos"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              Our Mission in Nigeria
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              Making electric mobility practical across Lagos, Abuja &amp; beyond.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              Nigeria’s EV market has crossed an inflection point—VAT-exempt
              electric cars, 0% import duty in 2026, and growing adoption from
              both European/Korean brands and Chinese EV manufacturers. Yet
              without trustworthy local charging infrastructure, EV ownership
              remains intimidating.
            </p>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              PHS Energy exists to solve that gap permanently: stocking genuine
              Blaupunkt AC wallboxes, Mixed CCS2 + GB/T commercial DC fast
              chargers, portable chargers and LiFePO4 JuiceBox power stations,
              paired with honest Nigerian electrical guidance.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Heritage & Authority Cards */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HERITAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-8 space-y-3"
              >
                <Icon className="w-5 h-5 text-[#0A54E1]" />
                <h3 className="font-display text-[20px] font-bold text-[#0B1220]">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4B5565]">{card.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner
        headline="Partner with Nigeria’s official Blaupunkt EV distributor."
        subtext="Whether you are equipping a private residence, an estate compound, a hospitality property or a nationwide commercial fleet, PHS Energy delivers."
        primaryCta={{ label: 'Contact PHS Energy', href: '/contact' }}
        secondaryCta={{ label: 'View Commercial Solutions', href: '/business' }}
      />
    </>
  );
}
