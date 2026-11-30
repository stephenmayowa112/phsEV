import { Sun, Zap, ShieldCheck, Car, Gauge } from 'lucide-react';

export default function PowerDiagram() {
  return (
    <div className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-5 sm:p-9 lg:p-11">
      <div className="max-w-2xl mb-7 sm:mb-9">
        <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1] mb-2">
          Nigerian Hybrid Power Architecture
        </p>
        <h3 className="font-display text-[22px] sm:text-[28px] lg:text-[30px] font-bold tracking-[-0.025em] text-[#0B1220]">
          How Blaupunkt integrates with grid, solar &amp; backup power
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {/* Stage 1: Power Sources */}
        <div className="rounded-[22px] bg-white border border-[#E3E8F0] p-6 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B7585]">
            01 · Supply Inputs
          </p>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#0B1220]">
              <Zap className="w-4 h-4 text-[#0A54E1] shrink-0" />
              DISCO Grid (1-Ph / 3-Ph)
            </div>
            <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#0B1220]">
              <Sun className="w-4 h-4 text-[#0A54E1] shrink-0" />
              Solar PV + Hybrid Inverter
            </div>
            <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#0B1220]">
              <Gauge className="w-4 h-4 text-[#0A54E1] shrink-0" />
              Sized Estate Generator
            </div>
          </div>
        </div>

        {/* Stage 2: Protection & CT Clamp */}
        <div className="rounded-[22px] bg-white border border-[#E3E8F0] p-6 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B7585]">
            02 · Protection &amp; CT
          </p>
          <ShieldCheck className="w-6 h-6 text-[#0A54E1]" />
          <h4 className="font-display text-[16px] font-bold text-[#0B1220]">
            Dedicated DB, RCBO &amp; Surge Protection
          </h4>
          <p className="text-[13px] leading-relaxed text-[#4B5565]">
            Surge Protection Device (SPD), proper earth rod verification, and CT
            load-balancing clamp safeguard home circuits.
          </p>
        </div>

        {/* Stage 3: Blaupunkt Wallbox */}
        <div className="rounded-[22px] bg-[#0A54E1] text-white p-6 space-y-3 shadow-[0_18px_36px_rgba(10,84,225,0.22)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/75">
            03 · Smart Control
          </p>
          <Zap className="w-6 h-6 text-white" />
          <h4 className="font-display text-[16px] font-bold">
            Blaupunkt SmartCharge Wallbox
          </h4>
          <p className="text-[13px] leading-relaxed text-white/85">
            Automatically throttles amperage when ACs or pumps switch on, and
            schedules charging for solar peaks via the Monta app.
          </p>
        </div>

        {/* Stage 4: Electric Vehicle */}
        <div className="rounded-[22px] bg-white border border-[#E3E8F0] p-6 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6B7585]">
            04 · Safe Charging
          </p>
          <Car className="w-6 h-6 text-[#0A54E1]" />
          <h4 className="font-display text-[16px] font-bold text-[#0B1220]">
            Your Electric Vehicle
          </h4>
          <p className="text-[13px] leading-relaxed text-[#4B5565]">
            Clean Type 2 or verified GB/T charging that pauses safely if power
            drops and resumes automatically when supply returns.
          </p>
        </div>
      </div>
    </div>
  );
}
