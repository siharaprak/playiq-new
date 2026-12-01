'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ArrowDown,
  Lock,
  Cpu,
  FileCheck2,
  Award,
} from 'lucide-react';

const CORE_FEATURES = [
  'Full access to all 15 structured modules (M00 Orientation through M14 Capstone)',
  '24/7 Orion effort-gated Socratic AI study coach across every lesson',
  '6 specialized AI coaching modes (Explain, Hint, Quiz, Coach, Learn Your Way, Lesson Rescue)',
  'Downloadable PDF student guides, active-recall worksheets & Mistake Bank templates',
  'Personal AI Tutor Builder (M09–M10) & 5-Prompt Personal Assistant + Local Memory Vault (M11–M12)',
  'Live Parent Proof Packet dashboard tracking retention, effort & written submissions',
  'Zero ads, zero algorithmic feeds, and strict parent-controlled data privacy',
];

const FOUNDING_EXTRAS = [
  '100% tuition waiver — save the full $499/year regular subscription price',
  'Zero credit card required — instant parent + student onboarding upon application',
  'Downloadable Parent Setup Guide PDF delivered immediately to your inbox',
  'Direct founding-family feedback line to shape PlayIQ V2 modules & features',
];

export function PricingComparisonCards() {
  const [billingView, setBillingView] = useState<'annual' | 'monthly'>('annual');

  const isAnnual = billingView === 'annual';
  const regularPrice = isAnnual ? '$499' : '$41.58';
  const regularUnit = isAnnual ? '/ year' : '/ mo';
  const discountedPrice = '$0';
  const discountedUnit = isAnnual ? '/ year' : '/ mo';
  const savingsBadge = isAnnual ? 'SAVE $499/YR • 100% OFF' : 'SAVE $41.58/MO • 100% OFF';

  return (
    <div className="space-y-8">
      {/* Interactive Billing Comparison Toggle */}
      <div className="flex flex-col items-center gap-3">
        <div
          className="inline-flex items-center p-1 bg-black/70 border border-slate-700/80 shadow-[0_0_24px_rgba(0,200,255,0.12)]"
          role="tablist"
          aria-label="Pricing display cadence"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isAnnual}
            onClick={() => setBillingView('annual')}
            className={`px-4 sm:px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer ${
              isAnnual
                ? 'bg-[#00c8ff] text-slate-950 shadow-[0_0_16px_rgba(0,200,255,0.45)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Annual Subscription
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isAnnual}
            onClick={() => setBillingView('monthly')}
            className={`px-4 sm:px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer ${
              !isAnnual
                ? 'bg-[#7b4fce] text-white shadow-[0_0_16px_rgba(123,79,206,0.5)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly Equivalent
          </button>
        </div>
        <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider text-center">
          {isAnnual
            ? 'Comparing standard $499/yr annual license against our $0 Founding Cohort rate'
            : 'Regular $499/yr annual license equals $41.58/mo — waived to $0/mo for Founding Cohort'}
        </p>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
        {/* Left Card: Regular Annual Subscription (Slashed Rate Reference) */}
        <div className="lg:col-span-5 glass-card p-6 sm:p-8 !rounded-none border border-slate-700/80 bg-[#050b1f]/90 flex flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 px-2.5 py-1 border border-slate-700 bg-slate-900/80">
                REGULAR SUBSCRIPTION
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Standard Public Rate
              </span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-200 uppercase tracking-wider">
              Standard Annual Plan
            </h2>
            <p className="font-mono text-xs text-slate-400 mt-2 leading-relaxed">
              Full 12-month PlayIQ family license upon general public release.
            </p>

            {/* Slashed Regular Price */}
            <div className="my-6 py-5 border-y border-slate-800/90">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1.5">
                Regular Price
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl sm:text-5xl font-black text-slate-400 line-through decoration-red-500/90 decoration-[3px]">
                  {regularPrice}
                </span>
                <span className="font-mono text-sm text-slate-500 uppercase tracking-wider">
                  {regularUnit}
                </span>
              </div>
              <p className="font-mono text-[11px] text-slate-500 mt-2">
                {isAnnual ? 'Equivalent to $41.58/month billed annually' : 'Billed annually at $499/year'}
              </p>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-3">
              Included in Standard License:
            </p>
            <ul className="space-y-3 font-mono text-xs text-slate-400">
              {CORE_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/80">
            <div className="w-full py-3.5 px-4 text-center font-mono text-xs uppercase tracking-widest text-slate-400 border border-slate-700/80 bg-black/40">
              Activates After Founding Cohort Fills
            </div>
          </div>
        </div>

        {/* Right Card: Founding Cohort Discounted Rate ($499 Slashed -> $0) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-9 !rounded-none border-2 border-[#00c8ff] bg-[linear-gradient(160deg,rgba(0,200,255,0.10)_0%,rgba(123,79,206,0.10)_45%,rgba(2,6,23,0.96)_100%)] shadow-[0_0_45px_rgba(0,200,255,0.22)] flex flex-col justify-between relative overflow-hidden">
          {/* Top Accent Glow Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00c8ff] via-[#39ff14] to-[#7b4fce]" />

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-950 bg-[#00c8ff] px-3 py-1 shadow-[0_0_14px_rgba(0,200,255,0.5)]">
                <Sparkles className="w-3.5 h-3.5" /> FOUNDING COHORT PASS
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 border border-emerald-400/60 bg-emerald-500/15 text-emerald-300">
                {savingsBadge}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
              Founding Beta Annual Access
            </h2>
            <p className="font-mono text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Get the complete <strong className="text-white">$499/year PlayIQ Annual Subscription</strong> completely waived while our inaugural 50-family cohort is open.
            </p>

            {/* Slashed Regular Price NEXT TO Discounted Rate */}
            <div className="my-6 p-5 sm:p-6 bg-black/65 border border-[#00c8ff]/40 shadow-[inset_0_0_24px_rgba(0,200,255,0.08)]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00c8ff] font-bold mb-2">
                    Founding Cohort Rate vs. Regular Price
                  </p>
                  <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                    <span
                      aria-label={`Regular price ${regularPrice} ${regularUnit}`}
                      className="font-display text-2xl sm:text-3xl font-bold text-slate-400 line-through decoration-red-500 decoration-[3px]"
                    >
                      {regularPrice}
                    </span>
                    <span className="font-display text-5xl sm:text-6xl font-black text-white drop-shadow-[0_0_20px_rgba(0,200,255,0.55)]">
                      {discountedPrice}
                    </span>
                    <span className="font-mono text-sm sm:text-base text-[#00c8ff] font-bold uppercase tracking-wider">
                      {discountedUnit}
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right font-mono">
                  <div className="inline-block px-3 py-1.5 bg-[#39ff14]/15 border border-[#39ff14]/50 text-[#39ff14] text-xs font-bold uppercase tracking-wider">
                    You Save $499.00
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1.5">
                    {isAnnual ? '$0.00/mo · No card required' : 'Regular $499/yr fully waived'}
                  </p>
                </div>
              </div>
            </div>

            {/* Everything Included + Founding Exclusives */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6 font-mono text-xs">
              <div className="p-3.5 bg-black/45 border border-slate-800 flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-[#00c8ff] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-bold uppercase text-[11px]">All 15 Modules + Orion AI</div>
                  <p className="text-slate-400 text-[11px] mt-0.5">Same full platform included in the $499/yr plan.</p>
                </div>
              </div>
              <div className="p-3.5 bg-black/45 border border-slate-800 flex items-start gap-2.5">
                <FileCheck2 className="w-4 h-4 text-[#7b4fce] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-bold uppercase text-[11px]">Parent Proof Telemetry</div>
                  <p className="text-slate-400 text-[11px] mt-0.5">Live proof reports, retention stats &amp; written artifacts.</p>
                </div>
              </div>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#39ff14] font-bold mb-3 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" /> Everything in the $499/yr Plan, Plus Founding Exclusives:
            </p>
            <ul className="space-y-2.5 font-mono text-xs text-slate-200">
              {FOUNDING_EXTRAS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00c8ff] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-[#00c8ff]/25 flex flex-col sm:flex-row gap-3">
            <a
              href="#claim-offer"
              className="btn-neon-filled flex-1 py-4 px-6 font-display text-sm font-bold uppercase tracking-[0.18em] text-center inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(0,200,255,0.45)]"
            >
              CLAIM $0 FOUNDING PASS <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              href="/beta"
              className="py-4 px-5 border border-[#7b4fce]/60 hover:border-[#00c8ff] bg-black/50 hover:bg-[#00c8ff]/10 text-slate-200 hover:text-white font-mono text-xs font-bold uppercase tracking-widest text-center inline-flex items-center justify-center transition-colors whitespace-nowrap"
            >
              Watch 100s Tour
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Zero Billing Details Required
            </span>
            <span>Limited to 50 Inaugural Families</span>
          </div>
        </div>
      </div>
    </div>
  );
}
