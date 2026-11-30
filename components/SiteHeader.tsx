'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { m, AnimatePresence } from 'motion/react';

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

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/92 backdrop-blur-md border-b border-[#E3E8F0]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap group py-2"
          onClick={() => setMobileOpen(false)}
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#0A54E1] shrink-0 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-[#0B1220]">
            PHS Energy
          </span>
        </Link>

        {/* Zone 2: Clean centered single-line links (lg+ so iPad portrait never crowds) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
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

        {/* Zone 3: Single crisp primary CTA + touch-friendly mobile/tablet drawer toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[13px] font-semibold tracking-[0.02em] px-5 lg:px-6 py-2.5 whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(10,84,225,0.22)]"
          >
            Request Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#0B1220] hover:bg-[#F1F4F9] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#E3E8F0] shadow-[0_24px_48px_rgba(11,18,32,0.08)]"
          >
            <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-5 flex flex-col gap-1 max-h-[calc(100svh-4rem)] overflow-y-auto">
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[46px] flex items-center px-3.5 rounded-xl text-[15px] font-medium transition-colors ${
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
                className={`min-h-[46px] flex items-center px-3.5 rounded-xl text-[15px] font-medium transition-colors ${
                  pathname === '/installation'
                    ? 'text-[#0A54E1] bg-[#F1F4F9]'
                    : 'text-[#4B5565] hover:bg-[#F1F4F9]'
                }`}
              >
                Installation &amp; Survey
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[46px] flex items-center px-3.5 rounded-xl text-[15px] font-medium transition-colors ${
                  pathname === '/faq'
                    ? 'text-[#0A54E1] bg-[#F1F4F9]'
                    : 'text-[#4B5565] hover:bg-[#F1F4F9]'
                }`}
              >
                FAQ
              </Link>

              <div className="pt-4 mt-2 border-t border-[#E3E8F0] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-6 transition-colors"
                >
                  Request a Quote
                </Link>
                <a
                  href="tel:+2348007473637"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#D4DCE9] text-[#0B1220] hover:border-[#0A54E1] text-[14px] font-semibold px-6 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0A54E1]" />
                  +234 800 747 3637
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
