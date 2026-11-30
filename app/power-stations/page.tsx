import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BatteryCharging, Sun, Zap, ShieldCheck, Info, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import JuiceBoxCalculator from '@/components/JuiceBoxCalculator';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { POWER_STATIONS, ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema, getProductSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blaupunkt JuiceBox Portable Power Stations in Nigeria (500, 1000 & 2000) | PHS Energy',
  description:
    'Silent LiFePO4 backup power for Nigerian homes and offices. Compare Blaupunkt JuiceBox 500, 1000 and 2000 with <10ms UPS, 3,500+ cycles and solar recharge.',
  alternates: { canonical: '/power-stations' },
};

export default function PowerStationsPage() {
  const stationFaqs = ALL_FAQS.filter((f) => f.category === 'Power Stations');

  const productSchemas = POWER_STATIONS.map((s) =>
    getProductSchema({
      name: `Blaupunkt ${s.model}`,
      model: s.model,
      description: `${s.capacityLabel} LiFePO4 portable power station (${s.ratedOutputLabel} rated output, ${s.fastCharge}, ${s.solarInput}, ${s.upsSwitchover}). ${s.bestFor}.`,
      image: '/images/juicebox-station.jpg',
      path: '/power-stations',
    })
  );

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Power Stations', path: '/power-stations' },
          ]),
          ...productSchemas,
          getFAQSchema(stationFaqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Power Stations' }]}
        eyebrow="Silent LiFePO4 Backup Power"
        title="Blaupunkt JuiceBox"
        accentWord="Power Stations."
        directAnswer="Blaupunkt JuiceBox portable power stations (500Wh, 1,024Wh and 2,048Wh) use thermally stable LiFePO4 batteries rated for 3,500+ cycles with <10ms UPS switchover and up to 500W solar input—giving Nigerian homes and offices silent, fume-free power for selected appliances during outages."
        primaryCta={{ label: 'Request JuiceBox Quote', href: '/contact?pathway=power-station' }}
        secondaryCta={{ label: 'Read Power Station Guide', href: '/ev-guide/best-portable-power-station-nigeria' }}
      />

      {/* Product Visual + Key Strengths */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative h-[320px] sm:h-[400px] rounded-[28px] overflow-hidden border border-[#E3E8F0]">
            <Image
              src="/images/juicebox-station.jpg"
              alt="Blaupunkt JuiceBox LiFePO4 portable power station silently powering a laptop, Wi-Fi router and fan in a Nigerian living room"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              Zero Fuel · Zero Fumes · Zero Wiring
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              Instant silent backup when NEPA takes light.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: BatteryCharging,
                  title: '3,500+ LiFePO4 Cycles',
                  desc: 'Approximately 10 years of daily cycling with high thermal safety.',
                },
                {
                  icon: Zap,
                  title: '<10ms UPS Mode',
                  desc: 'Keeps desktop workstations, Starlink and routers online without rebooting.',
                },
                {
                  icon: Sun,
                  title: '200W–500W Solar Input',
                  desc: 'Recharge silently from portable solar panels during extended blackouts.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Rapid Wall Recharge',
                  desc: 'Tops up 0–80% in under 40–60 minutes whenever grid power returns.',
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl bg-[#F1F4F9] border border-[#E3E8F0] p-5 space-y-1.5"
                  >
                    <Icon className="w-4 h-4 text-[#0A54E1]" />
                    <h3 className="font-display text-[15px] font-bold text-[#0B1220]">
                      {feat.title}
                    </h3>
                    <p className="text-[13px] text-[#4B5565] leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Model Comparison Cards */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14 border-t border-[#E3E8F0]">
        <div className="mb-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            Official Local Stock · Request a Quote
          </p>
          <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Compare JuiceBox 500, 1000 &amp; 2000
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {POWER_STATIONS.map((station) => (
            <div
              key={station.id}
              className="rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[12px] font-mono">
                  <span className="text-[#0A54E1] font-semibold">{station.chemistry}</span>
                  <span className="text-[#6B7585]">Request a quote</span>
                </div>
                <h3 className="font-display text-[24px] font-bold text-[#0B1220]">
                  Blaupunkt {station.model}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4B5565]">{station.bestFor}</p>

                <dl className="space-y-2.5 text-[13px] pt-2">
                  {[
                    ['Battery Capacity', station.capacityLabel],
                    ['Rated AC Output', station.ratedOutputLabel],
                    ['Fast AC Charge', station.fastCharge],
                    ['Solar Input', station.solarInput],
                    ['UPS Switchover', station.upsSwitchover],
                    ['Cycle Lifespan', station.cycles],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between py-2 border-b border-[#E3E8F0]"
                    >
                      <dt className="text-[#6B7585]">{k}</dt>
                      <dd className="font-mono font-semibold text-[#0B1220] tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Link
                href="/contact?pathway=power-station"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[13px] font-semibold py-3.5 px-6 transition-colors"
              >
                Request {station.model} Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Honest Capability & Non-EV Disclaimer */}
        <div className="mt-10 rounded-[24px] bg-white border border-[#D4E0F7] p-6 sm:p-8 flex items-start gap-4">
          <Info className="w-6 h-6 text-[#0A54E1] shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-[14px] leading-relaxed text-[#4B5565]">
            <p className="font-display font-bold text-[#0B1220] text-[16px]">
              Honest capacity guide: designed for selected appliances — not whole houses or EV charging
            </p>
            <p>
              Blaupunkt JuiceBox power stations are engineered for laptops,
              Starlink/Wi-Fi routers, TVs, standing fans, LED lights, POS
              terminals and light appliances. Runtime depends on your connected
              appliance wattage, usable battery capacity and conversion
              efficiency (~85%). JuiceBox is not designed to charge an electric
              car—explore our dedicated{' '}
              <Link href="/ev-chargers" className="text-[#0A54E1] font-semibold underline">
                Blaupunkt EV chargers
              </Link>{' '}
              for vehicle charging.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Runtime Calculator */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-12">
        <JuiceBoxCalculator stations={POWER_STATIONS} />
      </section>

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] mb-10">
          JuiceBox Power Station FAQs
        </h2>
        <FAQAccordion items={stationFaqs} defaultOpenIndex={0} />
      </section>

      <CtaBanner
        headline="Ready for silent, fume-free backup power?"
        subtext="Order genuine Blaupunkt JuiceBox 500, 1000 or 2000 units from PHS Energy with verified Nigerian warranty support."
        primaryCta={{ label: 'Request JuiceBox Quote', href: '/contact?pathway=power-station' }}
        secondaryCta={{ label: 'Explore EV Chargers', href: '/ev-chargers' }}
      />
    </>
  );
}
