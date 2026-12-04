import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="bg-white border-t border-[#E3E8F0] mt-16 sm:mt-24">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0A54E1]" aria-hidden="true" />
              <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0B1220]">
                PHS Energy
              </span>
            </Link>
            <p className="text-[14px] leading-relaxed text-[#4B5565] max-w-sm">
              Official distributor of Blaupunkt EV chargers and JuiceBox portable power
              stations in Nigeria. Backed by PHS (Pro Hands Supplies) with nationwide
              supply and certified installation.
            </p>
            <p className="text-[13px] text-[#6B7585]">
              German automotive engineering since Berlin 1924.
            </p>
          </div>

          {/* Products */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7585]">
              Products
            </h3>
            <ul className="space-y-2 text-[14px] text-[#4B5565]">
              <li>
                <Link href="/ev-chargers" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  All EV Chargers
                </Link>
              </li>
              <li>
                <Link
                  href="/ev-chargers/ac-chargers"
                  className="inline-block py-1 hover:text-[#0A54E1] transition-colors"
                >
                  AC Home Wallboxes
                </Link>
              </li>
              <li>
                <Link
                  href="/ev-chargers/dc-fast-chargers"
                  className="inline-block py-1 hover:text-[#0A54E1] transition-colors"
                >
                  DC Fast Chargers
                </Link>
              </li>
              <li>
                <Link
                  href="/ev-chargers/portable-chargers"
                  className="inline-block py-1 hover:text-[#0A54E1] transition-colors"
                >
                  Portable Chargers &amp; Cables
                </Link>
              </li>
              <li>
                <Link href="/power-stations" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  JuiceBox Power Stations
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions & Resources */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7585]">
              Explore
            </h3>
            <ul className="space-y-2 text-[14px] text-[#4B5565]">
              <li>
                <Link href="/business" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  For Business
                </Link>
              </li>
              <li>
                <Link href="/installation" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  Installation &amp; Survey
                </Link>
              </li>
              <li>
                <Link href="/ev-guide" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  Nigeria EV Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-block py-1 hover:text-[#0A54E1] transition-colors">
                  About PHS Energy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6B7585]">
              Nigeria Support
            </h3>
            <ul className="space-y-3 text-[14px] text-[#4B5565]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0A54E1] mt-0.5 shrink-0" />
                <span>Lagos · Abuja · Port Harcourt · Ibadan &amp; Nationwide</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0A54E1] shrink-0" />
                <a href="tel:+2348147982690" className="py-0.5 hover:text-[#0A54E1] transition-colors">
                  +234 814 798 2690
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0A54E1] shrink-0" />
                <a
                  href="mailto:decompresshub@gmail.com"
                  className="py-0.5 hover:text-[#0A54E1] transition-colors break-all"
                >
                  decompresshub@gmail.com
                </a>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 py-1 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8] transition-colors"
              >
                Book a free site survey
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#E3E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#6B7585]">
          <p>© {new Date().getFullYear()} PHS Energy — Official Blaupunkt EV Distributor in Nigeria.</p>
          <p>Part of PHS (Pro Hands Supplies) · Genuine European-certified stock</p>
        </div>
      </div>
    </footer>
  );
}
