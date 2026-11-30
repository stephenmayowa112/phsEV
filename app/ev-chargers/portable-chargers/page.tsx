import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { PORTABLE_CHARGERS, ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema, getProductSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Portable EV Chargers, Type 2 Cables & Adapters in Nigeria | PHS Energy',
  description:
    'Genuine Blaupunkt 3.7kW Schuko and 11kW Red CEE portable EV chargers, 2m–8m Type 2 cables (IP65, 2+ ton crush resistant) and CCS2/GB-T adapters in Nigeria.',
  alternates: { canonical: '/ev-chargers/portable-chargers' },
};

export default function PortableChargersPage() {
  const portableFaqs = ALL_FAQS.filter((f) =>
    ['faq-wall-socket', 'faq-which-plug', 'faq-any-car', 'faq-warranty'].includes(f.id)
  );

  const productSchemas = PORTABLE_CHARGERS.map((item) =>
    getProductSchema({
      name: item.product,
      model: item.product,
      description: `${item.power} · ${item.plug} · ${item.rating}. ${item.bestFor}.`,
      image: '/images/portable-charger.jpg',
      path: '/ev-chargers/portable-chargers',
    })
  );

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'EV Chargers', path: '/ev-chargers' },
            { name: 'Portable Chargers', path: '/ev-chargers/portable-chargers' },
          ]),
          ...productSchemas,
          getFAQSchema(portableFaqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'EV Chargers', href: '/ev-chargers' },
          { label: 'Portable Chargers & Cables' },
        ]}
        eyebrow="Boot-Ready Backup Charging & Accessories"
        title="Portable EV Chargers,"
        accentWord="Cables & Adapters."
        directAnswer="Blaupunkt portable EV chargers (3.7kW Schuko and 11kW Red CEE), heavy-duty Type 2 cables (2m, 5m and 8m) and verified CCS2/GB-T adapters give Nigerian EV drivers IP65 weather-sealed, flame-resistant flexibility for travel, secondary properties and socketed public stations."
        primaryCta={{ label: 'Request Pricing & Stock', href: '/contact?pathway=home' }}
        secondaryCta={{ label: 'Compare Home Wallboxes', href: '/ev-chargers/ac-chargers' }}
      />

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 relative h-[300px] sm:h-[380px] rounded-[28px] overflow-hidden border border-[#E3E8F0]">
            <Image
              src="/images/portable-charger.jpg"
              alt="Blaupunkt portable EV charger control box and weatherproof coiled Type 2 charging cable"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              Built Tough for Daily Handling
            </p>
            <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] leading-tight">
              IP65 waterproof, UL94 V-0 flame resistant &amp; crush-tested.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#4B5565]">
              Every Blaupunkt portable EV charger and Type 2 cable is engineered
              for real outdoor conditions—resisting heavy rain, dust, and over 2
              tons of accidental tyre drive-over pressure.
            </p>
            <div className="rounded-2xl bg-[#F1F4F9] border border-[#E3E8F0] p-5 flex items-start gap-3 text-[14px] text-[#4B5565]">
              <AlertTriangle className="w-5 h-5 text-[#0A54E1] shrink-0 mt-0.5" />
              <p>
                <strong className="text-[#0B1220]">Electrical safety note:</strong>{' '}
                Only plug a 3.7kW portable charger into a sound, properly earthed
                dedicated circuit. For everyday overnight home charging in
                Nigeria, a dedicated AC wallbox is faster and safer.
              </p>
            </div>
          </div>
        </div>

        {/* Product Spec Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PORTABLE_CHARGERS.map((item) => (
            <div
              key={item.id}
              className="rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[12px] font-mono">
                  <span className="text-[#0A54E1] font-semibold">{item.power}</span>
                  <span className="text-[#6B7585]">Request a quote</span>
                </div>
                <h3 className="font-display text-[21px] font-bold text-[#0B1220]">
                  {item.product}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#4B5565]">{item.bestFor}</p>

                <dl className="grid grid-cols-2 gap-3 text-[13px]">
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Plug / Standard</dt>
                    <dd className="font-medium text-[#0B1220] mt-0.5">{item.plug}</dd>
                  </div>
                  <div className="rounded-2xl bg-white border border-[#E3E8F0] p-3.5">
                    <dt className="text-[#6B7585]">Cable Length</dt>
                    <dd className="font-mono font-medium text-[#0B1220] mt-0.5">{item.length}</dd>
                  </div>
                </dl>

                <div className="flex items-center gap-2 text-[13px] font-medium text-[#0B1220]">
                  <ShieldCheck className="w-4 h-4 text-[#0A54E1] shrink-0" />
                  <span>{item.rating}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E3E8F0]">
                <Link
                  href="/contact?pathway=compatibility"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
                >
                  Confirm compatibility &amp; request quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#0B1220] mb-10">
          Portable Charger &amp; Adapter FAQs
        </h2>
        <FAQAccordion items={portableFaqs} defaultOpenIndex={0} />
      </section>

      <CtaBanner
        headline="Need the right cable or adapter for your imported EV?"
        subtext="Share a photo of your charging port with PHS Energy and we will supply verified Blaupunkt cables and adapters from local Nigerian stock."
        primaryCta={{ label: 'Check Port Compatibility', href: '/contact?pathway=compatibility' }}
        secondaryCta={{ label: 'Explore AC Wallboxes', href: '/ev-chargers/ac-chargers' }}
      />
    </>
  );
}
