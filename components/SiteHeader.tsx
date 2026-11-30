'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { href: '/ev-chargers', label: 'EV Chargers' },
  { href: '/power-stations', label: 'Power Stations' },
  { href: '/business', label: 'For Business' },
  { href: '/ev-guide', label: 'EV Guide' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/88 backdrop-blur-md border-b border-[#E3E8F0]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          onClick={() => setMobileOpen(false)}
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#0A54E1] shrink-0 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0B1220]">
            PHS Energy
          </span>
        </Link>

        {/* Zone 2: Clean centered single-line links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[14px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#0A54E1]'
                    : 'text-[#4B5565] hover:text-[#0B1220]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single crisp primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[13px] font-semibold tracking-[0.02em] px-6 py-2.5 whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(10,84,225,0.22)]"
          >
            Request Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#0B1220] hover:bg-[#F1F4F9] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-t border-[#E3E8F0]"
          >
            <div className="max-w-[1120px] mx-auto px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 px-3 rounded-xl text-[15px] font-medium transition-colors ${
                      active
                        ? 'text-[#0A54E1] bg-[#F1F4F9]'
                        : 'text-[#0B1220] hover:bg-[#F1F4F9]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/installation"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 rounded-xl text-[15px] font-medium text-[#4B5565] hover:bg-[#F1F4F9]"
              >
                Installation & Survey
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 rounded-xl text-[15px] font-medium text-[#4B5565] hover:bg-[#F1F4F9]"
              >
                FAQ
              </Link>
              <div className="pt-4 mt-2 border-t border-[#E3E8F0]">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold py-3.5 px-6 transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
