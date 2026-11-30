'use client';

import { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';

export type QuotePathway =
  | 'home'
  | 'commercial'
  | 'power-station'
  | 'survey'
  | 'compatibility';

interface QuoteFormProps {
  initialPathway?: QuotePathway;
}

const PATHWAY_OPTIONS: { id: QuotePathway; label: string }[] = [
  { id: 'home', label: 'Home EV Charger' },
  { id: 'commercial', label: 'Commercial / Fleet DC' },
  { id: 'power-station', label: 'JuiceBox Power Station' },
  { id: 'survey', label: 'Free Site Survey' },
  { id: 'compatibility', label: 'EV Compatibility Check' },
];

export default function QuoteForm({ initialPathway = 'home' }: QuoteFormProps) {
  const [pathway, setPathway] = useState<QuotePathway>(initialPathway);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lagos');
  const [vehicleOrSite, setVehicleOrSite] = useState('');
  const [powerSupply, setPowerSupply] = useState('Single-phase (standard home)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your name, phone number, and email address so our team can respond.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello PHS Energy, I would like a quote for ${
      PATHWAY_OPTIONS.find((p) => p.id === pathway)?.label
    } in ${city}. ${vehicleOrSite ? `Vehicle/Site: ${vehicleOrSite}.` : ''}`
  );

  if (submitted) {
    return (
      <div className="rounded-[28px] bg-[#F1F4F9] border border-[#D4E0F7] p-8 sm:p-12 text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-[#0A54E1] text-white mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-[26px] font-bold text-[#0B1220]">
          Enquiry received — thank you, {fullName}.
        </h3>
        <p className="text-[16px] text-[#4B5565] max-w-lg mx-auto leading-relaxed">
          Our PHS Energy technical team in Nigeria has logged your request for{' '}
          <strong className="text-[#0B1220]">
            {PATHWAY_OPTIONS.find((p) => p.id === pathway)?.label}
          </strong>{' '}
          in <strong className="text-[#0B1220]">{city}</strong> and will reach out
          within one business day with tailored Naira pricing and survey scheduling.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://wa.me/2348007473637?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-7 py-3.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat Immediately on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-[14px] font-semibold text-[#4B5565] hover:text-[#0B1220] cursor-pointer"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[22px] sm:rounded-[28px] bg-[#F1F4F9] border border-[#E3E8F0] p-5 sm:p-9 lg:p-11 space-y-6 sm:space-y-7"
      noValidate
    >
      <div>
        <label className="block text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6B7585] mb-3">
          Select Enquiry Pathway
        </label>
        <div className="flex flex-wrap gap-2">
          {PATHWAY_OPTIONS.map((opt) => {
            const active = opt.id === pathway;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPathway(opt.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0A54E1] text-white'
                    : 'bg-white text-[#4B5565] border border-[#E3E8F0] hover:border-[#0A54E1]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-name" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Tunde Adebayo"
            className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +234 803 000 0000"
            className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="quote-email" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
            Email Address *
          </label>
          <input
            id="quote-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="quote-city" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
            City / Location
          </label>
          <select
            id="quote-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
          >
            <option value="Lagos">Lagos (Island &amp; Mainland)</option>
            <option value="Abuja">Abuja (FCT)</option>
            <option value="Port Harcourt">Port Harcourt</option>
            <option value="Ibadan">Ibadan</option>
            <option value="Other Nigerian City">Other Nigerian City</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-vehicle" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
            {pathway === 'commercial'
              ? 'Site Type & Parking Capacity'
              : pathway === 'power-station'
                ? 'Appliances to Power'
                : 'Electric Vehicle Make & Model'}
          </label>
          <input
            id="quote-vehicle"
            type="text"
            value={vehicleOrSite}
            onChange={(e) => setVehicleOrSite(e.target.value)}
            placeholder={
              pathway === 'commercial'
                ? 'e.g. 60-room hotel in Victoria Island'
                : pathway === 'power-station'
                  ? 'e.g. Starlink, 2 laptops, TV & fan'
                  : 'e.g. BYD Atto 3, Hyundai Kona EV, Mercedes EQE'
            }
            className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="quote-supply" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
            Electrical Supply (if known)
          </label>
          <select
            id="quote-supply"
            value={powerSupply}
            onChange={(e) => setPowerSupply(e.target.value)}
            className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
          >
            <option>Single-phase (standard home)</option>
            <option>Three-phase (estate / commercial)</option>
            <option>Hybrid Solar + Inverter setup</option>
            <option>Estate microgrid / Diesel generator</option>
            <option>Not sure — please check on survey</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="quote-notes" className="block text-[13px] font-medium text-[#0B1220] mb-1.5">
          Additional Details (connector type, timeline, or installation questions)
        </label>
        <textarea
          id="quote-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us if your vehicle uses Type 2 / CCS2 or GB/T, or describe your site goals..."
          className="w-full rounded-2xl bg-white border border-[#D4DCE9] focus:border-[#0A54E1] px-4 py-3 text-[15px] text-[#0B1220] focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-[14px] font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-9 py-3.5 sm:py-4 transition-all hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(10,84,225,0.24)] cursor-pointer"
        >
          <Send className="w-4 h-4" />
          Request Tailored Quote
        </button>

        <a
          href={`https://wa.me/2348007473637?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center sm:justify-start gap-2 py-2 text-[14px] font-semibold text-[#0B1220] hover:text-[#0A54E1] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#0A54E1]" />
          Prefer WhatsApp? Message our team
        </a>
      </div>
    </form>
  );
}
