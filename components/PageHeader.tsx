import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  breadcrumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  accentWord?: string;
  directAnswer: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  accentWord,
  directAnswer,
  primaryCta,
  secondaryCta,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-[#E3E8F0]">
      {/* Subtle minimal redesign ambient dot grid & soft cobalt glow */}
      <div className="pointer-events-none absolute inset-0 hero-dot-grid opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[12%] w-[360px] h-[360px] rounded-full bg-[#BFD3FB]/35 blur-[90px]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] text-[#6B7585]">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#9AA6B8]" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#0A54E1] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#0B1220] font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-4">
          {eyebrow}
        </p>

        <h1 className="font-display text-[clamp(34px,4.8vw,58px)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B1220] max-w-4xl">
          {title}{' '}
          {accentWord ? <span className="text-[#0A54E1]">{accentWord}</span> : null}
        </h1>

        {/* AEO 40-60 word direct opening answer */}
        <p className="mt-6 text-[17px] sm:text-[18px] leading-[1.65] text-[#4B5565] max-w-3xl">
          {directAnswer}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-9 flex flex-wrap items-center gap-4">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-8 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(10,84,225,0.24)]"
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-[#D4DCE9] hover:border-[#0A54E1] text-[#0B1220] hover:text-[#0A54E1] bg-white text-[14px] font-semibold px-8 py-3.5 transition-colors"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
