import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Wrench,
  BookOpen,
  Building2,
  MapPin,
} from 'lucide-react';
import HeroVideoSection from '@/components/HeroVideoSection';
import IndustryTabs from '@/components/IndustryTabs';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { ALL_FAQS, GUIDE_ARTICLES, INDUSTRY_SOLUTIONS } from '@/lib/data';
import { getFAQSchema, getLocalBusinessSchema } from '@/lib/seo';

const PRODUCT_CARDS = [
  {
    index: '01',
    title: 'AC Home & Estate Chargers',
    spec: '7.4kW · 11kW · 22kW',
    description:
      'Blaupunkt SmartCharge and EasyCharge wallboxes with Monta app scheduling, RFID security, and dynamic load balancing for Nigerian homes.',
    image: '/images/ac-wallbox.jpg',
    alt: 'Blaupunkt AC EV wallbox charger installed on a residential garage wall',
    href: '/ev-chargers/ac-chargers',
    cta: 'Explore AC Wallboxes',
  },
  {
    index: '02',
    title: 'Commercial DC Fast Chargers',
    spec: '40kW · 160kW · CCS2 & GB/T',
    description:
      'Weatherproof IP55 commercial stations with Mixed CCS2 + GB/T connectors and OCPP billing for malls, hotels, filling stations and fleets.',
    image: '/images/dc-fast-charger.jpg',
    alt: 'Blaupunkt commercial dual-gun DC fast charger pedestal beside an electric SUV',
    href: '/ev-chargers/dc-fast-chargers',
    cta: 'Explore DC Fast Chargers',
  },
  {
    index: '03',
    title: 'Portable EV Chargers & Cables',
    spec: '3.7kW Schuko · 11kW CEE · Type 2',
    description:
      'IP65 waterproof, UL94 V-0 flame-resistant portable EV chargers, 2+ ton crush-resistant Type 2 cables and verified adapters.',
    image: '/images/portable-charger.jpg',
    alt: 'Blaupunkt portable EV charger control box and coiled Type 2 charging cable',
    href: '/ev-chargers/portable-chargers',
    cta: 'Explore Portable Gear',
  },
  {
    index: '04',
    title: 'JuiceBox Power Stations',
    spec: '500Wh · 1,024Wh · 2,048Wh LiFePO4',
    description:
      'Silent, fume-free LiFePO4 portable power with <10ms UPS switchover and solar recharge for workstations, routers, TVs and fans during NEPA outages.',
    image: '/images/juicebox-station.jpg',
    alt: 'Blaupunkt JuiceBox LiFePO4 portable power station powering home electronics during an outage',
    href: '/power-stations',
    cta: 'Explore Power Stations',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Free site & vehicle check',
    description:
      'Our Nigerian electrical engineers assess your distribution board, single- or three-phase supply, earthing, solar/generator backup, and your EV port (Type 2, CCS2 or GB/T).',
  },
  {
    step: '02',
    title: 'Certified local installation',
    description:
      'We supply genuine in-stock Blaupunkt hardware with dedicated RCBO, surge protection (SPD) and dynamic load balancing so charging never trips household breakers.',
  },
  {
    step: '03',
    title: 'Charge & scale with support',
    description:
      'Control sessions from the Monta app or monetise commercial bays via OCPP—backed by manufacturer warranty and local spare parts from PHS (Pro Hands Supplies).',
  },
];

export default function HomePage() {
  const homeFaqs = ALL_FAQS.slice(0, 6);
  const featuredGuides = GUIDE_ARTICLES.slice(0, 3);

  return (
    <>
      <JsonLd data={[getLocalBusinessSchema(), getFAQSchema(homeFaqs)]} />

      {/* 1. Centered Minimal Hero + Rounded-[28px] EV Video Background Showcase + Quick Matcher */}
      <HeroVideoSection />

      {/* 2. Calm Authority Numbers Strip */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-10 sm:py-14 border-t border-[#E3E8F0]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          <div>
            <p className="font-display text-[26px] sm:text-[34px] lg:text-[40px] font-bold tracking-[-0.03em] text-[#0B1220] tabular-nums">
              1924
            </p>
            <p className="mt-1.5 text-[13px] sm:text-[14px] text-[#4B5565] leading-snug">
              Blaupunkt German automotive heritage founded in Berlin
            </p>
          </div>
          <div>
            <p className="font-display text-[26px] sm:text-[34px] lg:text-[40px] font-bold tracking-[-0.03em] text-[#0A54E1] tabular-nums">
              0%
            </p>
            <p className="mt-1.5 text-[13px] sm:text-[14px] text-[#4B5565] leading-snug">
              Nigerian EV import duty (2026) &amp; VAT exemption accelerating adoption
            </p>
          </div>
          <div>
            <p className="font-display text-[24px] sm:text-[34px] lg:text-[40px] font-bold tracking-[-0.03em] text-[#0B1220] tabular-nums">
              3.7–400kW
            </p>
            <p className="mt-1.5 text-[13px] sm:text-[14px] text-[#4B5565] leading-snug">
              Complete AC, portable &amp; commercial DC range (Type 2, CCS2 &amp; GB/T)
            </p>
          </div>
          <div>
            <p className="font-display text-[26px] sm:text-[34px] lg:text-[40px] font-bold tracking-[-0.03em] text-[#0B1220] tabular-nums">
              3,500+
            </p>
            <p className="mt-1.5 text-[13px] sm:text-[14px] text-[#4B5565] leading-snug">
              LiFePO4 charge cycles on Blaupunkt JuiceBox backup power stations
            </p>
          </div>
        </div>
      </section>

      {/* 3. Product Ecosystem — 2x2 Minimal Rounded Cards */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2.5 sm:mb-3">
            Blaupunkt Hardware in Nigeria
          </p>
          <h2 className="font-display text-[clamp(26px,4vw,46px)] font-bold leading-[1.1] sm:leading-[1.08] tracking-[-0.03em] text-[#0B1220]">
            One certified ecosystem for home, commercial &amp; backup power.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
          {PRODUCT_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(10,84,225,0.12)] hover:border-[#C8D9F8]"
            >
              <div className="relative h-[210px] sm:h-[250px] w-full overflow-hidden bg-[#0B1220]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 540px"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-[12px] font-mono text-[#6B7585] mb-3">
                    <span>{card.index}</span>
                    <span className="text-[#0A54E1] font-medium">{card.spec}</span>
                  </div>
                  <h3 className="font-display text-[20px] sm:text-[23px] font-bold tracking-[-0.02em] text-[#0B1220] group-hover:text-[#0A54E1] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15px] leading-[1.65] text-[#4B5565]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#E3E8F0] inline-flex items-center gap-2 text-[14px] font-semibold text-[#0A54E1]">
                  {card.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Minimal 3-Step Process */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 border-t border-[#E3E8F0]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-9 sm:mb-14">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2.5 sm:mb-3">
              How PHS Energy Delivers
            </p>
            <h2 className="font-display text-[clamp(26px,4vw,46px)] font-bold leading-[1.1] sm:leading-[1.08] tracking-[-0.03em] text-[#0B1220]">
              Survey, install, charge.
            </h2>
          </div>
          <Link
            href="/installation"
            className="inline-flex items-center gap-2 py-1 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
          >
            See full installation process
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 sm:p-8 lg:p-9 space-y-3 sm:space-y-4"
            >
              <span className="font-mono text-[13px] font-semibold text-[#0A54E1] tabular-nums">
                {item.step}
              </span>
              <h3 className="font-display text-[19px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#0B1220]">
                {item.title}
              </h3>
              <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#4B5565]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Built for Every Nigerian Site */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 border-t border-[#E3E8F0]">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2.5 sm:mb-3">
            Residential &amp; Commercial Solutions
          </p>
          <h2 className="font-display text-[clamp(26px,4vw,46px)] font-bold leading-[1.1] sm:leading-[1.08] tracking-[-0.03em] text-[#0B1220]">
            Engineered for Nigerian homes, estates and commercial hubs.
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#4B5565]">
            With roughly 48 public stations nationwide at the end of 2025,
            reliable home wallboxes and OCPP commercial hubs are the backbone of
            electric mobility across Lagos, Abuja, Port Harcourt and Ibadan.
          </p>
        </div>

        <IndustryTabs solutions={INDUSTRY_SOLUTIONS} />
      </section>

      {/* 6. Why PHS Energy */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 border-t border-[#E3E8F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              Why PHS Energy × Blaupunkt
            </p>
            <h2 className="font-display text-[clamp(26px,3.6vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1220]">
              Genuine German hardware, backed locally in Nigeria.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              Operating as part of PHS (Pro Hands Supplies), we eliminate grey
              imports, overseas warranty delays and unverified adapters—matching
              every charger to your real electrical supply.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 py-1 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
              >
                About PHS Energy
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Official Distributor Warranty',
                text: 'Authentic European-certified Blaupunkt chargers and JuiceBox units supported directly in Nigeria.',
              },
              {
                icon: Zap,
                title: 'Type 2, CCS2 & GB/T Ready',
                text: 'Full support for European, Korean and Chinese import EVs—including 160kW Mixed CCS2 + GB/T hubs.',
              },
              {
                icon: Wrench,
                title: 'Real Nigerian Power Expertise',
                text: 'Every install evaluates voltage stability, earthing, RCBO/SPD protection, solar inverters and generators.',
              },
              {
                icon: MapPin,
                title: 'Lagos, Abuja & Nationwide Stock',
                text: 'Rapid site surveys in Lagos, Abuja, Port Harcourt and Ibadan with commercial rollout across Nigeria.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[22px] sm:rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 sm:p-7 space-y-2.5 sm:space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#0A54E1]" />
                  <h3 className="font-display text-[17px] font-bold text-[#0B1220]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#4B5565]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Nigeria EV Knowledge Centre Highlights */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 border-t border-[#E3E8F0]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2.5 sm:mb-3">
              Nigeria EV Knowledge Centre
            </p>
            <h2 className="font-display text-[clamp(26px,3.8vw,44px)] font-bold leading-[1.1] sm:leading-[1.08] tracking-[-0.03em] text-[#0B1220]">
              Straight answers on EV charging in Nigeria.
            </h2>
          </div>
          <Link
            href="/ev-guide"
            className="inline-flex items-center gap-2 py-1 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
          >
            Read the full 2026 EV Guide
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {featuredGuides.map((article) => (
            <Link
              key={article.slug}
              href={`/ev-guide/${article.slug}`}
              className="group rounded-[22px] sm:rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C8D9F8] hover:shadow-[0_18px_36px_rgba(10,84,225,0.10)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6B7585] mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-[#0A54E1]" />
                  <span>{article.pillar}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-display text-[18px] sm:text-[19px] font-bold text-[#0B1220] group-hover:text-[#0A54E1] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-[14px] leading-relaxed text-[#4B5565] line-clamp-3">
                  {article.directAnswer}
                </p>
              </div>
              <span className="mt-5 sm:mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0A54E1]">
                Read guide
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Numbered Minimal FAQ */}
      <section className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20 border-t border-[#E3E8F0]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2.5 sm:mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-[clamp(26px,4vw,46px)] font-bold leading-[1.1] sm:leading-[1.08] tracking-[-0.03em] text-[#0B1220]">
              Questions, answered.
            </h2>
          </div>
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 py-1 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
          >
            Browse all 23 FAQs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <FAQAccordion items={homeFaqs} defaultOpenIndex={0} />
      </section>

      {/* 9. Vibrant Cobalt Rounded-[32px] Final CTA Card */}
      <CtaBanner
        headline="Ready to power your EV or property in Nigeria?"
        subtext="Speak directly with PHS Energy’s engineers for current Naira quotes, vehicle port checks, or a free site survey in Lagos, Abuja, Port Harcourt or Ibadan."
        primaryCta={{ label: 'Request a Quote', href: '/contact' }}
        secondaryCta={{ label: 'Explore Commercial Hubs', href: '/business' }}
      />
    </>
  );
}
