'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, ArrowRight, CheckCircle2, Zap, ShieldCheck } from 'lucide-react';

const ROTATING_PHRASES = [
  'EV Charging in Nigeria',
  'Home & Commercial EV Power',
  'Silent JuiceBox Backup',
];

interface VideoScene {
  id: string;
  label: string;
  caption: string;
  subcaption: string;
  image: string;
  alt: string;
  metric: string;
}

const EV_SCENES: VideoScene[] = [
  {
    id: 'lagos-home',
    label: 'Home Wallbox · Lagos',
    caption: 'Overnight AC Charging at Your Residence',
    subcaption: 'Blaupunkt SmartCharge 7.4kW–22kW · Dynamic load balancing',
    image: '/images/ev-hero-lagos.jpg',
    alt: 'Electric SUV charging at a Blaupunkt wallbox outside a contemporary Lagos residence at twilight',
    metric: '11kW AC · Type 2',
  },
  {
    id: 'commercial-dc',
    label: 'Commercial DC Hub · Abuja',
    caption: 'Rapid 40kW–160kW Public & Fleet Charging',
    subcaption: 'Mixed CCS2 + GB/T connectors · OCPP billing ready',
    image: '/images/ev-commercial-hub.jpg',
    alt: 'Commercial Blaupunkt DC fast charging hub serving electric SUVs at a Nigerian hotel plaza at dusk',
    metric: '160kW DC · CCS2 + GB/T',
  },
  {
    id: 'garage-wallbox',
    label: 'German Precision · Berlin 1924',
    caption: 'Engineered for Real Nigerian Power Conditions',
    subcaption: 'Surge-protected · Grid, hybrid solar & generator ready',
    image: '/images/ac-wallbox.jpg',
    alt: 'Close-up of a Blaupunkt AC EV wallbox mounted on a clean garage wall with illuminated blue status bar',
    metric: 'IP55 / IP65 · CE Certified',
  },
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
      recommendation: 'Blaupunkt SmartCharge 11/22 (with verified adapter) or 160kW DC Mixed (CCS2 + GB/T)',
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
      recommendation: 'Blaupunkt 40kW DC Single or 160kW DC Dual / Mixed (CCS2 + GB/T)',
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
      recommendation: 'Blaupunkt JuiceBox 500, JuiceBox 1000 or JuiceBox 2000 (LiFePO4)',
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
      recommendation: 'Blaupunkt 3.7kW Schuko Portable, 11kW Red CEE or Type 2 Cable (2m–8m)',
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
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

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
    if (!isPlaying) return;
    const stepMs = 100;
    const sceneDurationMs = 7000;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / sceneDurationMs) * 100;
        if (next >= 100) {
          setSceneIndex((s) => (s + 1) % EV_SCENES.length);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeScene = EV_SCENES[sceneIndex];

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
    <section className="relative overflow-hidden bg-white">
      {/* Subtle minimal redesign ambient radial blobs + masked dot grid */}
      <div
        className="pointer-events-none absolute inset-0 hero-dot-grid opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-[14%] w-[420px] h-[420px] rounded-full bg-[#7FA8F5]/25 blur-[100px] ambient-blob"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-28 right-[10%] w-[380px] h-[380px] rounded-full bg-[#BFD3FB]/35 blur-[100px] ambient-blob"
        style={{ animationDelay: '-5s' }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1120px] mx-auto px-6 sm:px-8 pt-16 sm:pt-24 pb-12 text-center">
        {/* Subtle authority kicker — pure typography, no pill */}
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0A54E1] mb-6">
          Official Blaupunkt EV Distributor in Nigeria · Lagos · Abuja · Nationwide
        </p>

        {/* Centered massive minimal headline with animated cycling cobalt line */}
        <h1 className="font-display text-[clamp(40px,6.1vw,80px)] font-bold leading-[1.03] tracking-[-0.035em] text-[#0B1220] mx-auto max-w-[960px]">
          <span className="block min-h-[1.12em] text-[#0A54E1] relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROTATING_PHRASES[phraseIndex]}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {ROTATING_PHRASES[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="block mt-1">made simple.</span>
        </h1>

        <p className="mt-7 text-[18px] sm:text-[19px] leading-[1.6] text-[#4B5565] max-w-[600px] mx-auto">
          German-engineered AC home wallboxes, commercial DC fast chargers, and
          JuiceBox LiFePO4 backup stations — supplied locally with certified
          installation across Nigeria.
        </p>

        {/* Single bold rounded-full primary CTA (matching uploaded minimal redesign) */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold tracking-[0.04em] px-10 py-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(10,84,225,0.28)]"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/ev-chargers"
            className="inline-flex items-center justify-center rounded-full border border-[#D4DCE9] hover:border-[#0A54E1] bg-white/90 text-[#0B1220] hover:text-[#0A54E1] text-[14px] font-semibold px-8 py-4 transition-colors"
          >
            Explore Products
          </Link>
        </div>

        {/* Rounded-[28px] Cinematic EV Video Background Stage */}
        <div className="mt-14 relative rounded-[28px] overflow-hidden bg-[#0B1220] h-[360px] sm:h-[470px] lg:h-[520px] shadow-[0_30px_60px_rgba(10,84,225,0.16)] border border-[#E3E8F0]">
          {/* Animated crossfading multi-scene EV motion background reel */}
          <AnimatePresence mode="sync">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <div className={`relative w-full h-full ${isPlaying ? 'ken-burns-active' : ''}`}>
                <Image
                  src={activeScene.image}
                  alt={activeScene.alt}
                  fill
                  priority={sceneIndex === 0}
                  sizes="(max-width: 1120px) 100vw, 1120px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              {/* Subtle cinematic bottom scrim only so photography breathes cleanly */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/82 via-[#0B1220]/20 to-transparent"
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle ambient animated energy sweep along the bottom edge */}
          <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-4 z-10">
            <div className="text-left bg-[#0B1220]/60 backdrop-blur-md text-white/90 px-4 py-2 rounded-full text-[12px] font-mono tracking-wide border border-white/15">
              {activeScene.metric}
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause EV showcase reel' : 'Play EV showcase reel'}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1220]/65 hover:bg-[#0B1220]/85 backdrop-blur-md text-white text-[12px] font-medium px-4 py-2 border border-white/15 transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Reel</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play Reel</span>
                </>
              )}
            </button>
          </div>

          {/* Bottom Scene Caption & Interactive Reel Selector */}
          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-9 z-10 text-left">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8BB4FF] mb-2">
                  {activeScene.label}
                </p>
                <h2 className="font-display text-[22px] sm:text-[28px] font-bold text-white leading-tight tracking-[-0.02em]">
                  {activeScene.caption}
                </h2>
                <p className="mt-1.5 text-[14px] sm:text-[15px] text-white/80">
                  {activeScene.subcaption}
                </p>
              </div>

              {/* Scene switcher buttons with live playback progress bar */}
              <div className="flex items-center gap-2.5 shrink-0">
                {EV_SCENES.map((scene, idx) => {
                  const isActive = idx === sceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => {
                        setSceneIndex(idx);
                        setProgress(0);
                      }}
                      className={`group text-left px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white/18 border-white/40 text-white'
                          : 'bg-[#0B1220]/45 border-white/15 text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="block text-[11px] font-mono tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="block mt-1.5 h-0.5 w-12 bg-white/25 overflow-hidden rounded-full">
                        <span
                          className="block h-full bg-[#66A0FF] transition-all duration-100"
                          style={{
                            width: isActive ? `${progress}%` : idx < sceneIndex ? '100%' : '0%',
                          }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Redesign Animated Power Route Strip (exact mirror of .route) */}
        <div className="mt-9 max-w-[780px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-[13px] font-medium text-[#4B5565]">
          <span className="inline-flex items-center gap-2 text-[#0B1220] font-semibold shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#0A54E1]" />
            Blaupunkt Berlin · Est. 1924
          </span>
          <div className="relative w-full sm:flex-1 h-4 flex items-center min-w-[120px]">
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

        {/* Centered Quick Compatibility Finder Bar (exact mirror of minimal redesign #track bar) */}
        <div className="mt-14 max-w-[640px] mx-auto">
          <form
            onSubmit={handleQuickCheck}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-[#F1F4F9] p-2 rounded-[28px] sm:rounded-full border border-[#E3E8F0] focus-within:border-[#0A54E1] focus-within:bg-white transition-colors"
          >
            <label htmlFor="quick-ev-check" className="sr-only">
              Enter your EV model, city, or power need
            </label>
            <input
              id="quick-ev-check"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: BYD Atto 3, Lekki home, Abuja hotel, or Starlink backup"
              className="flex-1 bg-transparent px-5 py-3 text-[15px] text-[#0B1220] placeholder:text-[#6B7585] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#0B1220] hover:bg-[#0A54E1] text-white text-[14px] font-semibold px-7 py-3.5 whitespace-nowrap transition-colors cursor-pointer"
            >
              Match Charger
            </button>
          </form>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-4 text-left bg-[#F1F4F9] border border-[#D4E0F7] rounded-[24px] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A54E1] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {result.title}
                    </p>
                    <p className="font-display text-[17px] font-bold text-[#0B1220]">
                      {result.recommendation}
                    </p>
                    <p className="text-[14px] leading-relaxed text-[#4B5565]">
                      {result.detail}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href={result.href}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
                  >
                    {result.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-[14px] font-medium text-[#4B5565] hover:text-[#0B1220]"
                  >
                    Book a free site survey
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
