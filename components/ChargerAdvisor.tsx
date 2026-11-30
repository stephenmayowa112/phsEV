'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

type UseCase = 'home' | 'estate' | 'commercial' | 'travel';
type SupplyType = 'single' | 'three' | 'unsure';
type PortType = 'type2' | 'gbt' | 'mixed';

export default function ChargerAdvisor() {
  const [useCase, setUseCase] = useState<UseCase>('home');
  const [supply, setSupply] = useState<SupplyType>('single');
  const [port, setPort] = useState<PortType>('type2');

  const getRecommendation = () => {
    if (useCase === 'commercial') {
      if (port === 'gbt' || port === 'mixed') {
        return {
          model: 'Blaupunkt 160kW DC Mixed (CCS2 + GB/T)',
          power: '60kW – 160kW DC Fast Charging',
          reason:
            'Serves both European/Korean CCS2 vehicles and Chinese GB/T imports directly on one IP55 outdoor cabinet with OCPP revenue billing.',
          href: '/ev-chargers/dc-fast-chargers',
          cta: 'View DC Fast Chargers',
        };
      }
      return {
        model: 'Blaupunkt 40kW DC Single or 160kW DC Dual',
        power: '40kW – 160kW DC · OCPP Compliant',
        reason:
          'Choose 40kW DC Single for hotels and offices, or 160kW DC Dual for high-traffic malls, fuel stations and fleet depots.',
        href: '/ev-chargers/dc-fast-chargers',
        cta: 'View DC Fast Chargers',
      };
    }

    if (useCase === 'travel') {
      return {
        model:
          supply === 'three'
            ? 'Blaupunkt 11kW Portable Charger (Red CEE)'
            : 'Blaupunkt 3.7kW Portable Charger (Schuko)',
        power: supply === 'three' ? '11kW Three-Phase Portable' : '3.7kW Single-Phase Portable',
        reason:
          'IP65 weatherproof and UL94 V-0 flame-resistant backup charging for travel or secondary properties on properly earthed circuits.',
        href: '/ev-chargers/portable-chargers',
        cta: 'View Portable Chargers',
      };
    }

    if (useCase === 'estate') {
      return {
        model:
          supply === 'single'
            ? 'Blaupunkt EasyCharge 11 (Configured at 7.4kW)'
            : 'Blaupunkt SmartCharge 22 or EasyCharge 22 (Socket)',
        power: supply === 'single' ? '7.4kW Single-Phase' : 'Up to 22kW Three-Phase',
        reason:
          'Universal Type 2 socket or tethered lead with RFID card or Monta app access control and dynamic load balancing across shared bays.',
        href: '/ev-chargers/ac-chargers',
        cta: 'View AC Wallboxes',
      };
    }

    return {
      model:
        supply === 'three'
          ? 'Blaupunkt SmartCharge 11 or 22 AC Wallbox'
          : 'Blaupunkt SmartCharge 11 (Configured at 7.4kW)',
      power:
        supply === 'three'
          ? '11kW – 22kW Three-Phase AC'
          : '7.4kW Single-Phase Overnight AC',
      reason:
        port === 'gbt'
          ? 'Paired with a verified Type 2-to-GB/T AC adapter after port check. Includes Monta app scheduling and dynamic load balancing for Nigerian home breakers.'
          : 'Replenishes a typical 60kWh EV in ~6–8 hours overnight with Monta app solar/off-peak scheduling and dynamic load balancing.',
      href: '/ev-chargers/ac-chargers',
      cta: 'Explore Home AC Chargers',
    };
  };

  const rec = getRecommendation();

  return (
    <div className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-5 sm:p-9 lg:p-11">
      <div className="mb-6 sm:mb-8">
        <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
          30-Second Charger Finder
        </p>
        <h3 className="font-display text-[22px] sm:text-[30px] lg:text-[32px] font-bold tracking-[-0.025em] text-[#0B1220]">
          Find the right Blaupunkt charger for your site
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1 */}
          <div>
            <p className="text-[13px] font-semibold text-[#0B1220] mb-2.5">
              01 · Where will you charge?
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'home', label: 'Private Home' },
                { id: 'estate', label: 'Estate / Office' },
                { id: 'commercial', label: 'Public / Commercial Hub' },
                { id: 'travel', label: 'Portable / Backup' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setUseCase(opt.id as UseCase)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    useCase === opt.id
                      ? 'bg-[#0A54E1] text-white'
                      : 'bg-white text-[#4B5565] border border-[#E3E8F0] hover:border-[#0A54E1]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <p className="text-[13px] font-semibold text-[#0B1220] mb-2.5">
              02 · Electrical supply phase
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'single', label: 'Single-Phase (Standard Home)' },
                { id: 'three', label: 'Three-Phase' },
                { id: 'unsure', label: 'Not Sure Yet' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSupply(opt.id as SupplyType)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    supply === opt.id
                      ? 'bg-[#0A54E1] text-white'
                      : 'bg-white text-[#4B5565] border border-[#E3E8F0] hover:border-[#0A54E1]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div>
            <p className="text-[13px] font-semibold text-[#0B1220] mb-2.5">
              03 · Vehicle charging port standard
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'type2', label: 'Type 2 / CCS2 (Europe, Korea, GCC)' },
                { id: 'gbt', label: 'GB/T (Direct Chinese Import)' },
                { id: 'mixed', label: 'Mixed Public Vehicles' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPort(opt.id as PortType)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    port === opt.id
                      ? 'bg-[#0A54E1] text-white'
                      : 'bg-white text-[#4B5565] border border-[#E3E8F0] hover:border-[#0A54E1]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Card */}
        <div className="lg:col-span-5 rounded-[20px] sm:rounded-[24px] bg-white border border-[#D4E0F7] p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0A54E1]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Suggested Configuration
          </div>
          <h4 className="font-display text-[20px] sm:text-[22px] font-bold text-[#0B1220] leading-snug">
            {rec.model}
          </h4>
          <p className="font-mono text-[13px] text-[#0A54E1] font-medium">
            {rec.power}
          </p>
          <p className="text-[14px] leading-relaxed text-[#4B5565]">{rec.reason}</p>
          <p className="text-[12px] text-[#6B7585] pt-2 border-t border-[#E3E8F0]">
            Final charger specification is always confirmed by a qualified PHS
            Energy installer after inspecting voltage, earthing, phase and load
            capacity.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              href={rec.href}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[13px] font-semibold px-6 py-3 transition-colors"
            >
              {rec.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?pathway=survey"
              className="text-center sm:text-left py-1.5 text-[13px] font-semibold text-[#0B1220] hover:text-[#0A54E1]"
            >
              Book free survey
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
