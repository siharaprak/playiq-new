import { buildPublicPageJsonLd, PUBLIC_PAGE_FAQS, SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowRight,
  ArrowDown,
  Layers,
  Bot,
  FileText,
  Brain,
  FolderLock,
  LineChart,
} from 'lucide-react';
import { PricingComparisonCards } from '@/components/marketing/PricingComparisonCards';
import { BetaForm } from '@/components/forms/BetaForm';

export const metadata: Metadata = {
  title: 'Pricing & Founding Cohort Offer ($499/yr Waived to $0) | PlayIQ',
  description:
    'Compare PlayIQ’s regular $499/year annual subscription slashed to $0 for Founding Cohort families. Includes all 15 AI & STEM modules, 24/7 Orion Socratic coaching, custom AI builders, and Parent Proof telemetry.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'PlayIQ Pricing — Regular $499/yr Slashed to $0 for Founding Cohort',
    description:
      'Claim a 100% free Founding Cohort annual pass (regularly $499/year). All 15 modules, effort-gated Orion AI coach, and live Parent Proof Packet included.',
    url: `${SITE_URL}/pricing`,
  },
};

const VALUE_COMPARISON_ROWS = [
  {
    category: 'Private STEM / Study Skills Tutoring',
    annualCost: '$2,400–$4,800/yr',
    effortGated: false,
    parentProof: false,
    customBuilders: false,
    note: '$60–$120/hr for 1–2 hrs/week; no 24/7 study companion',
    highlight: false,
  },
  {
    category: 'Unsupervised General AI Subscriptions',
    annualCost: '$240–$480/yr',
    effortGated: false,
    parentProof: false,
    customBuilders: false,
    note: 'Hands out copy-paste answers with zero learning guardrails',
    highlight: false,
  },
  {
    category: 'Generic Homework & Quiz Apps',
    annualCost: '$180–$360/yr',
    effortGated: false,
    parentProof: false,
    customBuilders: false,
    note: 'Passive multiple-choice drills; no real conceptual ownership',
    highlight: false,
  },
  {
    category: 'PlayIQ Annual Subscription (Founding Cohort)',
    regularCost: '$499/yr',
    annualCost: '$0/yr',
    effortGated: true,
    parentProof: true,
    customBuilders: true,
    note: 'All 15 modules, Orion AI coach, AI Tutor & Assistant builders + Parent Proof',
    highlight: true,
  },
];

const INCLUDED_PILLARS = [
  {
    icon: Brain,
    tag: 'M00 • BLUEPRINT',
    title: 'Diagnostic Learning Assessment',
    desc: 'Calibrates your teen’s starting study habits, pacing preferences, and AI workspace orientation before Module 1 begins.',
    accent: '#00c8ff',
  },
  {
    icon: Layers,
    tag: 'M01–M08 • CORE ENGINE',
    title: '8 Cognitive Mastery Modules',
    desc: 'AI Learning Code, Digital Smarts, Pre-Learn System, Lesson Rescue, Compression, Mistake Bank, Study Packs, and CER Writing Clarity.',
    accent: '#7b4fce',
  },
  {
    icon: Bot,
    tag: 'M09–M10 • AI TUTOR',
    title: 'Build & Test a Personal AI Tutor',
    desc: 'Teens compile their own personal_learning_knowledge_file.md and run a 6-test verification suite inside their parent-approved AI workspace.',
    accent: '#00c8ff',
  },
  {
    icon: FolderLock,
    tag: 'M11–M12 • AI ASSISTANT',
    title: '5-Prompt Assistant & Local Memory Vault',
    desc: 'Step-by-step Personal Assistant Studio + 5 copy-paste prompts to build a private, local-drive Markdown memory system with zero coding.',
    accent: '#39ff14',
  },
  {
    icon: FileText,
    tag: 'M13–M14 • CAPSTONE',
    title: 'Creator Preview & Master Trial',
    desc: 'Future Character Storyboard preview plus a 6-stage Capstone Master Trial proving independent, end-to-end study system ownership.',
    accent: '#7b4fce',
  },
  {
    icon: LineChart,
    tag: 'PARENT PORTAL',
    title: 'Live Parent Proof Packet',
    desc: 'Real-time proof telemetry showing recall retention, hint assistance ratios, completed active-recall worksheets, and written reflections.',
    accent: '#00c8ff',
  },
];

export default async function PricingPage({
  searchParams,
}: {
  searchParams:
    | Promise<{ [key: string]: string | string[] | undefined }>
    | { [key: string]: string | string[] | undefined };
}) {
  const resolvedParams = await Promise.resolve(searchParams);
  const sourceParam = resolvedParams?.source || resolvedParams?.utm_source;
  const source =
    typeof sourceParam === 'string'
      ? sourceParam
      : Array.isArray(sourceParam)
      ? sourceParam[0]
      : undefined;

  const promoParam =
    resolvedParams?.promo ||
    resolvedParams?.code ||
    resolvedParams?.promoCode ||
    resolvedParams?.accessCode;
  const initialPromo =
    typeof promoParam === 'string'
      ? promoParam
      : Array.isArray(promoParam)
      ? promoParam[0]
      : undefined;

  const headersList = await headers();
  const referer = headersList.get('referer');

  let detectedSource = source;
  if (!detectedSource) {
    if (referer) {
      if (
        referer.includes('facebook.com') ||
        referer.includes('instagram.com') ||
        referer.includes('t.co') ||
        referer.includes('twitter.com') ||
        referer.includes('linkedin.com') ||
        referer.includes('tiktok.com')
      ) {
        detectedSource = 'social_organic';
      } else if (
        referer.includes('google.com') ||
        referer.includes('bing.com') ||
        referer.includes('yahoo.com')
      ) {
        detectedSource = 'search_organic';
      } else if (
        referer.includes('mail.google.com') ||
        referer.includes('outlook.live.com') ||
        referer.includes('yahoo.com/mail')
      ) {
        detectedSource = 'email_organic';
      } else {
        try {
          const url = new URL(referer);
          if (!url.hostname.includes('weplayiq.com') && !url.hostname.includes('localhost')) {
            detectedSource = `referral:${url.hostname}`;
          }
        } catch {
          // invalid referer url
        }
      }
    }

    if (!detectedSource) {
      detectedSource = 'pricing_page';
    }
  }

  const baseJsonLd = buildPublicPageJsonLd('/pricing');
  const pricingJsonLd = {
    ...baseJsonLd,
    '@graph': [
      ...baseJsonLd['@graph'],
      {
        '@type': 'Product',
        name: 'PlayIQ Annual Subscription — Course 1: The Apprentice',
        description:
          'Full annual access to PlayIQ’s 15-module AI-guided STEM and cognitive study system for teens ages 13–17, regularly $499/year and waived to $0 for Founding Cohort families.',
        brand: { '@type': 'Brand', name: 'PlayIQ' },
        offers: [
          {
            '@type': 'Offer',
            name: 'Founding Cohort Annual Pass (100% Waived)',
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/LimitedAvailability',
            url: `${SITE_URL}/pricing`,
          },
          {
            '@type': 'Offer',
            name: 'Standard Annual Subscription',
            price: '499',
            priceCurrency: 'USD',
            availability: 'https://schema.org/PreOrder',
            url: `${SITE_URL}/pricing`,
          },
        ],
      },
    ],
  };

  const faqs = PUBLIC_PAGE_FAQS['/pricing'];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <main className="w-full bg-[#020617] star-field min-h-screen relative overflow-hidden">
        {/* Ambient Neon Glows */}
        <div className="absolute top-[12%] right-[8%] w-[560px] h-[560px] bg-[rgba(123,79,206,0.09)] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-[42%] left-[4%] w-[520px] h-[520px] bg-[rgba(0,200,255,0.07)] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-24 relative z-10 space-y-16 sm:space-y-24">
          {/* ═══════════ 1. HERO: SLASHED $499/YR -> $0 FOUNDING OFFER ═══════════ */}
          <section className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#00c8ff] bg-[rgba(0,200,255,0.1)] shadow-[0_0_18px_rgba(0,200,255,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-[#00c8ff]" />
              <span className="font-mono uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[0.68rem] text-[#00c8ff] font-bold">
                FOUNDING COHORT VALUE OFFER • SAVE $499/YEAR
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-wider text-white leading-[1.1]">
              REGULAR{' '}
              <span className="text-slate-400 line-through decoration-red-500 decoration-[4px]">
                $499/YR
              </span>{' '}
              <span className="block sm:inline text-[#00c8ff] text-glow-cyan">
                NOW $0 FOR FOUNDING FAMILIES.
              </span>
            </h1>

            <p className="font-mono text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Get full annual access to PlayIQ&apos;s complete 15-module AI &amp; STEM mastery platform, 24/7 Orion Socratic coaching, and live Parent Proof Packet telemetry—with 100% of the regular $499/year tuition waived while our 50-spot Founding Cohort is open.
            </p>

            {/* Compact Above-the-Fold Price Anchor Bar */}
            <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 bg-black/70 border border-[#00c8ff]/40 shadow-[0_0_25px_rgba(0,200,255,0.15)] font-mono text-xs">
              <span className="flex items-center gap-2">
                <span className="text-slate-400 uppercase">Regular:</span>
                <span className="text-slate-400 line-through decoration-red-500 font-bold text-sm">
                  $499/yr
                </span>
              </span>
              <span className="text-slate-600 hidden sm:inline">→</span>
              <span className="flex items-center gap-1.5 text-[#39ff14] font-bold text-sm uppercase">
                <CheckCircle2 className="w-4 h-4 text-[#39ff14]" /> $0/yr Founding Pass
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> No Credit Card Needed
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href="#claim-offer"
                className="btn-neon-filled w-full sm:w-auto px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,200,255,0.4)]"
              >
                CLAIM $0 FOUNDING SPOT <ArrowDown className="w-4 h-4" />
              </a>
              <Link
                href="/apprentice"
                className="w-full sm:w-auto px-7 py-4 border border-slate-700 hover:border-[#7b4fce] bg-black/50 hover:bg-[#7b4fce]/10 text-slate-200 hover:text-white font-mono text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition-colors"
              >
                EXPLORE 15-MODULE CURRICULUM <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          {/* ═══════════ 2. INTERACTIVE SLASHED PRICING COMPARISON ═══════════ */}
          <section aria-label="Subscription pricing comparison">
            <PricingComparisonCards />
          </section>

          {/* ═══════════ 3. VALUE PROPOSITION COMPARISON TABLE ═══════════ */}
          <section className="space-y-6">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#00c8ff] font-bold">
                &gt; OVERALL VALUE PROPOSITION
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-white uppercase tracking-wider">
                What a <span className="text-[#7b4fce] text-glow-magenta">$499/Year</span> PlayIQ License Replaces
              </h2>
              <p className="font-mono text-xs sm:text-sm text-slate-400 leading-relaxed">
                Most families spend thousands a year stitching together tutors, unsupervised AI chatbots, and passive homework apps—without ever seeing proof of real retention.
              </p>
            </div>

            <div className="glass-card !p-0 !rounded-none border border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono border-collapse">
                  <thead className="text-[10px] text-slate-400 uppercase tracking-widest bg-black/60 border-b border-slate-800">
                    <tr>
                      <th className="px-5 py-4">Solution</th>
                      <th className="px-4 py-4 whitespace-nowrap">Typical Annual Cost</th>
                      <th className="px-4 py-4 text-center whitespace-nowrap">Effort-Gated AI</th>
                      <th className="px-4 py-4 text-center whitespace-nowrap">Parent Proof</th>
                      <th className="px-4 py-4 text-center whitespace-nowrap">Custom AI Builders</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-xs">
                    {VALUE_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.category}
                        className={
                          row.highlight
                            ? 'bg-[rgba(0,200,255,0.09)] border-l-4 border-l-[#00c8ff]'
                            : 'hover:bg-white/[0.02]'
                        }
                      >
                        <td className="px-5 py-4">
                          <div
                            className={`font-display font-bold text-sm uppercase tracking-wide ${
                              row.highlight ? 'text-[#00c8ff]' : 'text-slate-200'
                            }`}
                          >
                            {row.category}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">{row.note}</p>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          {row.regularCost ? (
                            <div className="flex items-baseline gap-2">
                              <span className="text-slate-400 line-through decoration-red-500 decoration-2 text-xs">
                                {row.regularCost}
                              </span>
                              <span className="text-[#39ff14] font-black text-base">
                                {row.annualCost}
                              </span>
                            </div>
                          ) : (
                            <span className="text-slate-300 font-bold">{row.annualCost}</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {row.effortGated ? (
                            <CheckCircle2 className="w-5 h-5 text-[#39ff14] mx-auto" />
                          ) : (
                            <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                          )}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {row.parentProof ? (
                            <CheckCircle2 className="w-5 h-5 text-[#39ff14] mx-auto" />
                          ) : (
                            <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                          )}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {row.customBuilders ? (
                            <CheckCircle2 className="w-5 h-5 text-[#39ff14] mx-auto" />
                          ) : (
                            <XCircle className="w-5 h-5 text-slate-600 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* ═══════════ 4. EVERYTHING INCLUDED IN THE $499/YR SUBSCRIPTION ═══════════ */}
          <section className="space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#7b4fce] font-bold">
                &gt; FULL PLATFORM DELIVERABLES
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-white uppercase tracking-wider">
                Every Module, Tool &amp; Proof Report Included
              </h2>
              <p className="font-mono text-xs sm:text-sm text-slate-400">
                Zero locked upsells. Founding families receive 100% of the $499/year subscription experience from day one.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 font-mono">
              {INCLUDED_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="glass-card p-6 !rounded-none border border-slate-800 hover:border-[#00c8ff]/50 transition-colors space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 border"
                        style={{
                          color: pillar.accent,
                          borderColor: `${pillar.accent}55`,
                          backgroundColor: `${pillar.accent}12`,
                        }}
                      >
                        {pillar.tag}
                      </span>
                      <Icon className="w-5 h-5" style={{ color: pillar.accent }} />
                    </div>
                    <h3 className="font-display text-base font-bold text-white uppercase tracking-wider">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ═══════════ 5. CLAIM YOUR $0 FOUNDING PASS (EMBEDDED FORM) ═══════════ */}
          <section
            id="claim-offer"
            className="scroll-mt-24 grid md:grid-cols-12 gap-8 sm:gap-10 items-start"
          >
            {/* Left: Transparent Order / Savings Summary */}
            <div className="md:col-span-5 glass-card p-6 sm:p-8 !rounded-none border-t-4 border-t-[#00c8ff] space-y-6 font-mono">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#00c8ff] font-bold mb-1">
                  &gt; OFFER SUMMARY
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-black text-white uppercase tracking-wider">
                  Founding Cohort Tuition Waiver
                </h2>
              </div>

              <div className="p-4 bg-black/60 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>PlayIQ Annual Subscription (15 Modules)</span>
                  <span className="line-through decoration-red-500 font-bold">$499.00</span>
                </div>
                <div className="flex items-center justify-between text-emerald-400">
                  <span>Founding Cohort Pilot Waiver (100% OFF)</span>
                  <span className="font-bold">−$499.00</span>
                </div>
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-white font-bold text-sm">
                  <span className="uppercase tracking-wider">Total Due Today</span>
                  <span className="font-display text-2xl text-[#39ff14]">$0.00</span>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00c8ff] shrink-0 mt-0.5" />
                  <span>Instant parent &amp; teen account setup link after submitting.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00c8ff] shrink-0 mt-0.5" />
                  <span>Parent Setup Guide PDF delivered directly to your email.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00c8ff] shrink-0 mt-0.5" />
                  <span>No credit card collected—zero surprise auto-renewals.</span>
                </li>
              </ul>

              <div className="p-4 bg-emerald-500/10 border border-emerald-500/35 text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" /> Zero-Risk Founding Guarantee
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  You are never billed during the Founding Cohort pilot. Prefer to watch the 100-second video walkthrough first?{' '}
                  <Link href="/beta#vsl" className="text-[#00c8ff] underline hover:text-white">
                    Watch the pilot overview →
                  </Link>
                </p>
              </div>
            </div>

            {/* Right: Live Application Form */}
            <div className="md:col-span-7 glass-card p-6 sm:p-8 border border-[rgba(123,79,206,0.4)] !rounded-none">
              <div className="mb-6">
                <h3 className="text-[#7b4fce] font-display text-xl sm:text-2xl font-bold uppercase tracking-wider drop-shadow-[0_0_5px_#7b4fce]">
                  &gt; CLAIM YOUR $0 ANNUAL PASS
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  Reserve 1 of 50 Founding Cohort spots (regularly $499/year). Takes under 60 seconds.
                </p>
              </div>
              <BetaForm source={detectedSource} initialPromo={initialPromo} />
            </div>
          </section>

          {/* ═══════════ 6. PRICING & VALUE FAQ ═══════════ */}
          <section className="glass-card p-6 sm:p-10 !rounded-none border-t-2 border-t-[#00c8ff] space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#00c8ff] font-bold mb-1">
                &gt; PRICING QUESTIONS
              </p>
              <h2 className="font-display text-xl sm:text-3xl font-bold text-white uppercase tracking-wider">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 font-mono text-xs">
              {faqs.map((faq) => (
                <div key={faq.question} className="p-4 bg-black/45 border border-slate-800 space-y-2">
                  <h3 className="font-bold text-white text-sm leading-snug">
                    &gt; {faq.question}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <span className="text-slate-400">
                Have a question about multiple teens or homeschool co-ops?
              </span>
              <Link
                href="/contact"
                className="text-[#00c8ff] hover:text-white font-bold uppercase tracking-widest inline-flex items-center gap-1.5"
              >
                Contact Our Team <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
