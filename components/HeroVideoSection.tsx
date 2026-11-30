'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { m, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
} from 'lucide-react';

// Audio-stripped (ac_none), 720p-capped, eco-compressed Cloudinary stream for fast first-frame playback
const CLOUDINARY_MP4_URL =
  'https://res.cloudinary.com/dkkyvnhhg/video/upload/ac_none,w_1280,c_limit,q_auto:eco,f_mp4/gemini_generated_video_659a6519_bdemiv.mp4';
const CLOUDINARY_WEBM_URL =
  'https://res.cloudinary.com/dkkyvnhhg/video/upload/ac_none,w_1280,c_limit,q_auto:eco,f_webm/gemini_generated_video_659a6519_bdemiv.webm';
const CLOUDINARY_POSTER_URL =
  'https://res.cloudinary.com/dkkyvnhhg/video/upload/so_0,w_1280,c_limit,q_auto:eco,f_jpg/gemini_generated_video_659a6519_bdemiv.jpg';
const CLOUDINARY_EMBED_FALLBACK =
  'https://player.cloudinary.com/embed/?cloud_name=dkkyvnhhg&public_id=gemini_generated_video_659a6519_bdemiv&player[autoplay]=true&player[muted]=true&player[loop]=true&player[controls]=false&player[hideContextMenu]=true';

const ROTATING_PHRASES = [
  'EV Charging in Nigeria',
  'Home & Commercial EV Power',
  'Silent JuiceBox Backup',
];

interface QuickMatchResult {
  title: string;
  recommendation: string;
  detail: string;
  href: string;
  cta: string;
}

function getQuickRecommendation(query: string): QuickMatchResult {
  const q = query.toLowerCase();

  if (
    q.includes('byd') ||
    q.includes('geely') ||
    q.includes('chery') ||
    q.includes('gbt') ||
    q.includes('gb/t') ||
    q.includes('chinese')
  ) {
    return {
      title: 'Chinese Import / GB/T & Type 2 Compatibility',
      recommendation:
        'Blaupunkt SmartCharge 11/22 (with verified adapter) or 160kW DC Mixed (CCS2 + GB/T)',
      detail:
        'Many direct Chinese EV imports in Nigeria use GB/T ports while export-spec units use Type 2 / CCS2. Our engineers verify your charging port photo and configure the right Blaupunkt wallbox or commercial Mixed DC unit.',
      href: '/ev-chargers/dc-fast-chargers',
      cta: 'Explore CCS2 + GB/T Options',
    };
  }

  if (
    q.includes('hotel') ||
    q.includes('mall') ||
    q.includes('station') ||
    q.includes('fleet') ||
    q.includes('office') ||
    q.includes('commercial') ||
    q.includes('dc')
  ) {
    return {
      title: 'Commercial & Public Charging Site',
      recommendation:
        'Blaupunkt 40kW DC Single or 160kW DC Dual / Mixed (CCS2 + GB/T)',
      detail:
        'Built with IP55 outdoor enclosures, 150V–1000V wide-voltage compatibility, dynamic load balancing and OCPP billing software so your site can monetise every charging session.',
      href: '/business',
      cta: 'Request Commercial Assessment',
    };
  }

  if (
    q.includes('juice') ||
    q.includes('nepa') ||
    q.includes('backup') ||
    q.includes('laptop') ||
    q.includes('starlink') ||
    q.includes('fan') ||
    q.includes('power station')
  ) {
    return {
      title: 'Silent Backup for Selected Appliances',
      recommendation:
        'Blaupunkt JuiceBox 500, JuiceBox 1000 or JuiceBox 2000 (LiFePO4)',
      detail:
        '3,500+ charge cycles, <10ms UPS switchover and up to 500W solar input for laptops, routers, TVs and fans during NEPA outages. Note: JuiceBox is for selected appliances, not EV charging.',
      href: '/power-stations',
      cta: 'Calculate Your Runtime',
    };
  }

  if (
    q.includes('portable') ||
    q.includes('travel') ||
    q.includes('socket') ||
    q.includes('cable')
  ) {
    return {
      title: 'Flexible Portable Charging & Cables',
      recommendation:
        'Blaupunkt 3.7kW Schuko Portable, 11kW Red CEE or Type 2 Cable (2m–8m)',
      detail:
        'IP65 weather-sealed, UL94 V-0 flame-resistant portable chargers and 2+ ton crush-resistant Type 2 cables—ideal as backup travel gear alongside a home wallbox.',
      href: '/ev-chargers/portable-chargers',
      cta: 'See Portable Chargers',
    };
  }

  return {
    title: 'Recommended Nigerian Home EV Setup',
    recommendation: 'Blaupunkt SmartCharge 11 or EasyCharge 11/22 AC Wallbox',
    detail:
      'Single-phase homes support up to 7.4kW overnight (~8 hrs for a 60kWh battery); three-phase compounds unlock 11kW–22kW. Book a free PHS Energy site survey in Lagos, Abuja, Port Harcourt or Ibadan to verify earthing, phase and load capacity.',
    href: '/ev-chargers/ac-chargers',
    cta: 'Compare AC Wallboxes',
  };
}

export default function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  // Quick Compatibility Bar (mirrors minimal redesign #track bar)
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QuickMatchResult | null>(null);

  useEffect(() => {
    const phraseTimer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3400);
    return () => window.clearInterval(phraseTimer);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay handled natively by browser muted policy
    });
  }, [videoFailed]);

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) {
      setResult(getQuickRecommendation('home ev'));
      return;
    }
    setResult(getQuickRecommendation(cleaned));
  };

  return (
    <div className="bg-white">
      {/* Full-Bleed Cinematic EV Video Background Hero — svh safe for mobile browsers */}
      <section className="relative w-full min-h-[68svh] sm:min-h-[78svh] lg:min-h-[82svh] max-h-[860px] flex items-center justify-center overflow-hidden bg-[#0B1220]">
        {/* Looping Silent Background Video Layer */}
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover scale-[1.01] pointer-events-none"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={CLOUDINARY_POSTER_URL}
            onError={() => setVideoFailed(true)}
          >
            <source src={CLOUDINARY_WEBM_URL} type="video/webm" />
            <source src={CLOUDINARY_MP4_URL} type="video/mp4" />
          </video>
        ) : (
          <iframe
            src={CLOUDINARY_EMBED_FALLBACK}
            title="PHS Energy Blaupunkt EV Charging Background Video"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            className="absolute inset-0 w-full h-full border-0 pointer-events-none scale-110"
          />
        )}

        {/* Balanced dark editorial scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/68 via-[#0B1220]/54 to-[#0B1220]/80"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,84,225,0.18)_0%,rgba(11,18,32,0.25)_70%)]"
          aria-hidden="true"
        />

        {/* Centered Minimal Redesign Hero Content */}
        <div className="relative z-10 w-full max-w-[1120px] mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28 text-center">
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#8BB4FF] mb-4 sm:mb-6 leading-relaxed">
            Official Blaupunkt EV Distributor in Nigeria · Lagos · Abuja · Nationwide
          </p>

          <h1 className="font-display text-[clamp(32px,6vw,78px)] font-bold leading-[1.05] sm:leading-[1.03] tracking-[-0.03em] sm:tracking-[-0.035em] text-white mx-auto max-w-[960px]">
            <span className="block min-h-[1.15em] text-[#6AA3FF] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <m.span
                  key={ROTATING_PHRASES[phraseIndex]}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {ROTATING_PHRASES[phraseIndex]}
                </m.span>
              </AnimatePresence>
            </span>
            <span className="block mt-1">made simple.</span>
          </h1>

          <p className="mt-5 sm:mt-7 text-[15px] sm:text-[18px] lg:text-[19px] leading-[1.6] text-white/85 max-w-[580px] mx-auto">
            German-engineered AC home wallboxes, commercial DC fast chargers,
            and JuiceBox LiFePO4 backup stations — supplied locally with
            certified installation across Nigeria.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold tracking-[0.04em] px-8 sm:px-10 py-3.5 sm:py-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_16px_38px_rgba(10,84,225,0.42)]"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ev-chargers"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-full border border-white/35 hover:border-white bg-white/10 hover:bg-white/18 backdrop-blur-md text-white text-[14px] font-semibold px-8 py-3.5 sm:py-4 transition-colors"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* Airy White Continuation: Animated Power Route Strip + Quick EV Compatibility Matcher */}
      <section className="relative overflow-hidden bg-white">
        <div
          className="pointer-events-none absolute inset-0 hero-dot-grid opacity-45"
          aria-hidden="true"
        />

        <div className="relative max-w-[1120px] mx-auto px-5 sm:px-8 py-10 sm:py-14 lg:py-16 text-center">
          {/* Minimal Redesign Animated Route Strip */}
          <div className="max-w-[780px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-5 text-[12px] sm:text-[13px] font-medium text-[#4B5565]">
            <span className="inline-flex items-center gap-2 text-[#0B1220] font-semibold shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#0A54E1]" />
              Blaupunkt Berlin · Est. 1924
            </span>
            <div className="relative w-full max-w-[220px] sm:max-w-none sm:flex-1 h-4 flex items-center min-w-[100px]">
              <div className="w-full border-t-2 border-dashed border-[#9DB7EE]" />
              <span
                className="route-dot absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0A54E1] shadow-[0_0_0_5px_rgba(10,84,225,0.18)]"
                aria-hidden="true"
              />
            </div>
            <span className="inline-flex items-center gap-2 text-[#0B1220] font-semibold shrink-0">
              <Zap className="w-4 h-4 text-[#0A54E1]" />
              Nigerian Homes, Estates &amp; Fleets
            </span>
          </div>

          {/* Centered Quick EV Compatibility Finder Bar */}
          <div className="mt-8 sm:mt-10 max-w-[640px] mx-auto">
            <form
              onSubmit={handleQuickCheck}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5 bg-[#F1F4F9] p-2 rounded-[22px] sm:rounded-full border border-[#E3E8F0] focus-within:border-[#0A54E1] focus-within:bg-white transition-colors"
            >
              <label htmlFor="quick-ev-check" className="sr-only">
                Enter your EV model, city, or power need
              </label>
              <input
                id="quick-ev-check"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try: BYD Atto 3, Lekki home, Abuja hotel..."
                className="flex-1 bg-transparent px-4 sm:px-5 py-3 text-[14px] sm:text-[15px] text-[#0B1220] placeholder:text-[#6B7585] focus:outline-none min-w-0"
              />
              <button
                type="submit"
                className="min-h-[46px] rounded-[16px] sm:rounded-full bg-[#0B1220] hover:bg-[#0A54E1] text-white text-[14px] font-semibold px-7 py-3 whitespace-nowrap transition-colors cursor-pointer"
              >
                Match Charger
              </button>
            </form>

            <AnimatePresence>
              {result && (
                <m.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-4 text-left bg-[#F1F4F9] border border-[#D4E0F7] rounded-[22px] sm:rounded-[24px] p-5 sm:p-6"
                >
                  <div className="space-y-1.5">
                    <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A54E1] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {result.title}
                    </p>
                    <p className="font-display text-[16px] sm:text-[17px] font-bold text-[#0B1220]">
                      {result.recommendation}
                    </p>
                    <p className="text-[14px] leading-relaxed text-[#4B5565]">
                      {result.detail}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href={result.href}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8] py-1"
                    >
                      {result.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="text-[14px] font-medium text-[#4B5565] hover:text-[#0B1220] py-1"
                    >
                      Book a free site survey
                    </Link>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
