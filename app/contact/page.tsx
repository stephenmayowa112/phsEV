import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import QuoteForm, { type QuotePathway } from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { getBreadcrumbSchema, getLocalBusinessSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact PHS Energy — Request EV Charger Quote or Free Site Survey in Nigeria',
  description:
    'Request current Naira pricing, book a free EV charger site survey in Lagos, Abuja, Port Harcourt or Ibadan, or check your vehicle port compatibility with PHS Energy.',
  alternates: { canonical: '/contact' },
};

const VALID_PATHWAYS: QuotePathway[] = [
  'home',
  'commercial',
  'power-station',
  'survey',
  'compatibility',
];

interface ContactPageProps {
  searchParams: Promise<{ pathway?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const sp = await searchParams;
  const initialPathway: QuotePathway =
    sp.pathway && VALID_PATHWAYS.includes(sp.pathway as QuotePathway)
      ? (sp.pathway as QuotePathway)
      : 'home';

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact & Quote', path: '/contact' },
          ]),
          getLocalBusinessSchema(),
        ]}
      />

      <PageHeader
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact & Quote' }]}
        eyebrow="Direct Nigerian Technical Desk"
        title="Request a Quote or"
        accentWord="Free Site Survey."
        directAnswer="Reach PHS Energy’s Nigerian sales and engineering team for current Naira pricing on Blaupunkt AC wallboxes, commercial DC fast chargers (40kW–160kW CCS2 & GB/T), portable EV chargers and JuiceBox power stations—or schedule a free on-site electrical assessment in Lagos, Abuja, Port Harcourt or Ibadan."
      />

      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Multi-Pathway Quote Form */}
          <div className="lg:col-span-8">
            <QuoteForm initialPathway={initialPathway} />
          </div>

          {/* Direct Channels Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-7 space-y-5">
              <h2 className="font-display text-[20px] font-bold text-[#0B1220]">
                Direct Channels
              </h2>
              <ul className="space-y-4 text-[14px] text-[#4B5565]">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0A54E1] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1220]">Sales &amp; Surveys</p>
                    <a href="tel:+2348147982690" className="hover:text-[#0A54E1]">
                      +234 814 798 2690
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0A54E1] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1220]">Email</p>
                    <a href="mailto:decompresshub@gmail.com" className="hover:text-[#0A54E1]">
                      decompresshub@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0A54E1] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1220]">Operations Hub</p>
                    <p>Victoria Island, Lagos · Engineering coverage in Abuja, Port Harcourt, Ibadan &amp; nationwide</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0A54E1] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1220]">Business Hours</p>
                    <p>Mon–Fri: 8:00 AM – 6:00 PM WAT</p>
                    <p>Sat: 9:00 AM – 3:00 PM WAT</p>
                  </div>
                </li>
              </ul>

              <a
                href="https://wa.me/2348147982690?text=Hello%20PHS%20Energy%2C%20I%20would%20like%20to%20enquire%20about%20Blaupunkt%20EV%20chargers%20in%20Nigeria."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1220] hover:bg-[#0A54E1] text-white text-[13px] font-semibold py-3.5 px-6 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-[24px] bg-white border border-[#E3E8F0] p-7 space-y-2.5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A54E1]">
                Fast Port Identification
              </p>
              <p className="text-[14px] leading-relaxed text-[#4B5565]">
                Unsure whether your imported EV uses Type 2, CCS2 or GB/T? Send
                a photo of your open charging flap via WhatsApp and our
                engineers will confirm the exact Blaupunkt charger and adapter
                within hours.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
