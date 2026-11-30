import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import FAQSearchClient from '@/components/FAQSearchClient';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { ALL_FAQS } from '@/lib/data';
import { getBreadcrumbSchema, getFAQSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'EV Charger & JuiceBox Power Station FAQs in Nigeria | PHS Energy',
  description:
    '23 clear answers on Blaupunkt EV chargers in Nigeria: AC vs DC, charging times, Type 2 vs CCS2 vs GB/T, generators, solar, NEPA outages, VAT/duty and JuiceBox runtime.',
  alternates: { canonical: '/faq' },
};

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          getFAQSchema(ALL_FAQS),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        eyebrow="23 Direct Answers · AEO Optimised"
        title="Frequently Asked"
        accentWord="Questions."
        directAnswer="Straightforward, engineering-backed answers to every key question about Blaupunkt EV chargers, Nigerian residential and commercial installation, Type 2 vs CCS2 vs GB/T compatibility, solar and generator backup, 2026 EV duty exemptions, and JuiceBox LiFePO4 portable power stations."
      />

      <section className="max-w-[920px] mx-auto px-6 sm:px-8 py-16">
        <FAQSearchClient faqs={ALL_FAQS} />
      </section>

      <CtaBanner
        headline="Still have a question about your EV or electrical board?"
        subtext="Send our engineers your car model or charging port photo for a fast, verified recommendation."
        primaryCta={{ label: 'Contact Technical Team', href: '/contact' }}
        secondaryCta={{ label: 'Explore Nigeria EV Guide', href: '/ev-guide' }}
      />
    </>
  );
}
