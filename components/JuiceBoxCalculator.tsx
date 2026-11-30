'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BatteryCharging, Info, Plus, Minus, ArrowRight } from 'lucide-react';
import type { PowerStationSpec } from '@/lib/data';

interface AppliancePreset {
  id: string;
  name: string;
  watts: number;
  defaultCount: number;
}

const APPLIANCES: AppliancePreset[] = [
  { id: 'laptop', name: 'Laptop & Monitor', watts: 65, defaultCount: 1 },
  { id: 'router', name: 'Starlink / Wi-Fi Router', watts: 35, defaultCount: 1 },
  { id: 'fan', name: 'Standing Fan', watts: 55, defaultCount: 1 },
  { id: 'tv', name: '55" LED Smart TV', watts: 95, defaultCount: 0 },
  { id: 'lights', name: 'LED Room Lighting (4 bulbs)', watts: 40, defaultCount: 1 },
  { id: 'fridge', name: 'Inverter Fridge (avg draw)', watts: 140, defaultCount: 0 },
  { id: 'pos', name: 'POS / Small Office Desk', watts: 50, defaultCount: 0 },
];

const EFFICIENCY_FACTOR = 0.85;

export default function JuiceBoxCalculator({
  stations,
}: {
  stations: PowerStationSpec[];
}) {
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    APPLIANCES.reduce(
      (acc, item) => ({ ...acc, [item.id]: item.defaultCount }),
      {} as Record<string, number>
    )
  );

  const totalWatts = APPLIANCES.reduce(
    (sum, item) => sum + (counts[item.id] || 0) * item.watts,
    0
  );

  const updateCount = (id: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(6, (prev[id] || 0) + delta)),
    }));
  };

  return (
    <div className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-5 sm:p-9 lg:p-11">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#E3E8F0]">
        <div>
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
            Interactive Outage Estimator
          </p>
          <h3 className="font-display text-[22px] sm:text-[30px] lg:text-[32px] font-bold tracking-[-0.025em] text-[#0B1220]">
            Calculate realistic JuiceBox runtime
          </h3>
        </div>
        <div className="rounded-2xl bg-white border border-[#E3E8F0] px-5 py-3 flex md:block items-center justify-between md:text-right">
          <span className="block text-[11px] uppercase tracking-[0.1em] text-[#6B7585]">
            Connected Load
          </span>
          <span className="font-mono text-[22px] sm:text-[24px] font-bold text-[#0B1220] tabular-nums">
            {totalWatts}W
          </span>
        </div>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Appliance Selectors */}
        <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
          {APPLIANCES.map((item) => {
            const qty = counts[item.id] || 0;
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 border transition-colors ${
                  qty > 0
                    ? 'bg-white border-[#C8D9F8]'
                    : 'bg-white/60 border-[#E3E8F0]'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-medium text-[14px] sm:text-[15px] text-[#0B1220] truncate">
                    {item.name}
                  </p>
                  <p className="font-mono text-[12px] text-[#6B7585] tabular-nums">
                    ~{item.watts}W each
                  </p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateCount(item.id, -1)}
                    aria-label={`Remove one ${item.name}`}
                    className="w-10 h-10 rounded-full border border-[#D4DCE9] hover:border-[#0A54E1] flex items-center justify-center text-[#0B1220] hover:text-[#0A54E1] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-mono text-[15px] font-semibold tabular-nums text-[#0B1220]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCount(item.id, 1)}
                    aria-label={`Add one ${item.name}`}
                    className="w-10 h-10 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Model Comparison */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            {stations.map((station) => {
              const exceedsOutput = totalWatts > station.ratedOutputW;
              const hours =
                totalWatts > 0
                  ? (station.capacityWh * EFFICIENCY_FACTOR) / totalWatts
                  : 0;

              return (
                <div
                  key={station.id}
                  className="rounded-2xl bg-white border border-[#E3E8F0] p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BatteryCharging className="w-5 h-5 text-[#0A54E1] shrink-0" />
                      <div className="min-w-0">
                        <h4 className="font-display text-[16px] sm:text-[17px] font-bold text-[#0B1220]">
                          {station.model}
                        </h4>
                        <p className="font-mono text-[11px] sm:text-[12px] text-[#6B7585] tabular-nums">
                          {station.capacityLabel} · {station.ratedOutputLabel} max
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {totalWatts === 0 ? (
                        <span className="font-mono text-[12px] sm:text-[13px] text-[#6B7585]">
                          Select loads
                        </span>
                      ) : exceedsOutput ? (
                        <span className="font-mono text-[12px] sm:text-[13px] font-semibold text-amber-700">
                          Exceeds {station.ratedOutputLabel}
                        </span>
                      ) : (
                        <>
                          <span className="block font-mono text-[20px] sm:text-[22px] font-bold text-[#0A54E1] tabular-nums leading-none">
                            {hours >= 10 ? hours.toFixed(0) : hours.toFixed(1)} hrs
                          </span>
                          <span className="text-[11px] text-[#6B7585]">
                            est. runtime
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-white border border-[#E3E8F0] p-4 flex items-start gap-3 text-[13px] text-[#4B5565] leading-relaxed">
            <Info className="w-4 h-4 text-[#0A54E1] shrink-0 mt-0.5" />
            <p>
              Estimates apply an ~85% usable conversion factor. JuiceBox units
              power selected home or office appliances—not whole houses or
              electric vehicles.
            </p>
          </div>

          <Link
            href="/contact?pathway=power-station"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold py-3.5 px-6 transition-colors"
          >
            Request JuiceBox Naira Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
