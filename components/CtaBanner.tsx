import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  eyebrow?: string;
  headline: string;
  subtext: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function CtaBanner({
  eyebrow = 'Official Blaupunkt EV Distributor · Nigeria',
  headline,
  subtext,
  primaryCta,
  secondaryCta,
}: CtaBannerProps) {
  return (
    <section className="max-w-[1120px] mx-auto px-6 sm:px-8 pt-10 pb-6">
      <div className="rounded-[32px] bg-[#0A54E1] text-white px-8 py-14 sm:px-14 sm:py-20 text-center shadow-[0_30px_60px_rgba(10,84,225,0.22)]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75 mb-4">
          {eyebrow}
        </p>
        <h2 className="font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] max-w-3xl mx-auto">
          {headline}
        </h2>
        <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-white/85 max-w-2xl mx-auto">
          {subtext}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryCta.href}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F1F4F9] text-[#0A54E1] text-[14px] font-semibold px-9 py-4 transition-all hover:-translate-y-0.5"
          >
            {primaryCta.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/45 hover:border-white hover:bg-white/10 text-white text-[14px] font-semibold px-8 py-4 transition-colors"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
