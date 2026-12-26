import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Check, ChevronDown, FileText, ShieldCheck, Truck } from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { SUBSCRIPTION_PLANS } from '../data/initialState';
import { formatUZS } from '../i18n/translations';
import { CINEMATIC_EASE, RevealBlock } from '../components/motion/MotionPrimitives';

export function BusinessPage() {
  const { navigate, showToast } = useApp();
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [need, setNeed] = useState('Corporate EV Fleet & Mobility');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Corporate inquiry recorded in sandbox.', 'success');
  };

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6B36A]">
              Rentify for Business
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#101828] dark:text-white leading-tight">
              Enterprise asset infrastructure without rigid capital lockup.
            </h1>
            <p className="text-[15px] text-[#667085] dark:text-slate-300 leading-relaxed max-w-xl">
              Equip construction sites, production crews, and corporate teams across Tashkent and regional hubs with unified invoicing, role-based approvals, and SLA replacement terms.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('pricing')}
                className="h-11 px-6 rounded-full bg-[#477BFF] text-white text-sm font-medium"
              >
                Compare plans
              </button>
              <button
                type="button"
                onClick={() => navigate('category', 'business')}
                className="h-11 px-6 rounded-full border border-[#101828]/15 dark:border-white/15 text-sm font-medium text-[#101828] dark:text-white"
              >
                Browse corporate inventory
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-7">
            <h2 className="text-lg font-semibold text-[#101828] dark:text-white mb-4">
              Request enterprise onboarding
            </h2>
            {sent ? (
              <div className="p-4 rounded-xl bg-[#477BFF]/10 text-sm text-[#101828] dark:text-white">
                Thank you. Your corporate brief for <strong>{company}</strong> has been logged in this sandbox preview.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Organization name"
                  className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
                />
                <select
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
                >
                  <option>Corporate EV Fleet & Mobility</option>
                  <option>Heavy Machinery & Site Generators</option>
                  <option>IT Workstations & Office Fit-Out</option>
                  <option>API & Partner Portal Integration</option>
                </select>
                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-[#101828] dark:bg-white text-white dark:text-[#101828] text-sm font-medium"
                >
                  Submit request
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { Icon: Building2, title: 'Multi-branch RBAC', desc: 'Manage regional cost centers, approvers, and equipment assignments under one corporate account.' },
            { Icon: FileText, title: 'VAT invoicing & contracts', desc: 'Centralized rental statements and legally reviewable agreement templates ready for enterprise procurement.' },
            { Icon: ShieldCheck, title: 'Priority SLA swaps', desc: 'Replacement guarantees for critical IT, vehicle, and industrial machinery deployments.' },
          ].map(({ Icon, title, desc }, i) => (
            <RevealBlock
              key={title}
              delay={i * 0.06}
              className="p-6 rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] space-y-3"
            >
              <Icon className="w-5 h-5 text-[#477BFF]" />
              <h3 className="text-lg font-semibold text-[#101828] dark:text-white">{title}</h3>
              <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">{desc}</p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PricingPage() {
  const { showToast } = useApp();
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
              Subscriptions
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#101828] dark:text-white">
              Transparent owner & business plans
            </h1>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-xs font-medium ${
                !annual ? 'bg-[#477BFF] text-white' : 'text-[#667085]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-xs font-medium ${
                annual ? 'bg-[#477BFF] text-white' : 'text-[#667085]'
              }`}
            >
              Annual (save ~18%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 pt-10">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const price = annual ? plan.annualUZS : plan.monthlyUZS;
            return (
              <div
                key={plan.id}
                className={`p-6 rounded-2xl flex flex-col border ${
                  plan.highlighted
                    ? 'bg-[#0B1220] text-white border-[#D6B36A]'
                    : 'bg-white dark:bg-[#141C2B] text-[#101828] dark:text-white border-[#101828]/[0.09] dark:border-white/[0.09]'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-lg font-semibold">{plan.name}</div>
                  <p className={`text-xs ${plan.highlighted ? 'text-slate-300' : 'text-[#667085] dark:text-slate-400'}`}>
                    {plan.audience}
                  </p>
                </div>
                <div className="my-6">
                  <div className="font-mono text-xl font-semibold tabular-nums">
                    {price < 0 ? 'Custom' : price === 0 ? 'Free' : formatUZS(price)}
                  </div>
                  {price > 0 && (
                    <div className={`text-[11px] ${plan.highlighted ? 'text-slate-400' : 'text-[#667085]'}`}>
                      per month
                    </div>
                  )}
                </div>
                <div className="text-xs font-medium text-[#D6B36A] mb-4">
                  {plan.listingsLimit} · {plan.commission}
                </div>
                <ul className="space-y-2.5 text-xs mb-6 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#477BFF] shrink-0 mt-0.5" />
                      <span className={plan.highlighted ? 'text-slate-200' : 'text-[#667085] dark:text-slate-300'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    showToast(`${plan.name} tier selected (no live billing in sandbox).`, 'info')
                  }
                  className={`h-10 rounded-xl text-xs font-medium transition-colors ${
                    plan.highlighted
                      ? 'bg-[#477BFF] hover:bg-[#3568EB] text-white'
                      : 'border border-[#101828]/15 dark:border-white/15 hover:border-[#477BFF]'
                  }`}
                >
                  {price < 0 ? 'Contact sales' : 'Select plan'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HowItWorksPage() {
  const { navigate } = useApp();
  const pillars = [
    {
      num: '01',
      Icon: ShieldCheck,
      title: 'Verification & Trust',
      body: 'Every owner profile displays an explicit verification state (Verified, Pending, or Unverified). Never fabricated.',
    },
    {
      num: '02',
      Icon: FileText,
      title: 'Clear Digital Agreements',
      body: 'Structured contract templates capture dates, deposit rules, responsibilities, and cancellation terms before handover.',
    },
    {
      num: '03',
      Icon: Truck,
      title: 'Express Pickup & Returns',
      body: 'Coordinate door-to-door logistics across Tashkent and regional hubs aligned with booking start and return windows.',
    },
  ];
  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="max-w-2xl space-y-3">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
            Lifecycle guide
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#101828] dark:text-white">
            How Rentify works
          </h1>
          <p className="text-[15px] text-[#667085] dark:text-slate-300 leading-relaxed">
            Built so individuals, production teams, and enterprises can rent and monetize high-value assets with clear accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {pillars.map(({ num, Icon, title, body }) => (
            <div
              key={num}
              className="p-7 rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] space-y-3"
            >
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5 text-[#477BFF]" />
                <span className="font-mono text-xs text-[#D6B36A]">{num}</span>
              </div>
              <h2 className="text-lg font-semibold text-[#101828] dark:text-white">{title}</h2>
              <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigate('explore')}
            className="h-11 px-6 rounded-full bg-[#477BFF] text-white text-sm font-medium"
          >
            Browse catalog
          </button>
          <button
            type="button"
            onClick={() => navigate('add-listing')}
            className="h-11 px-6 rounded-full border border-[#101828]/15 dark:border-white/15 text-sm font-medium text-[#101828] dark:text-white"
          >
            List your first asset
          </button>
        </div>
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: 'Are bookings and payments live in this preview?',
    a: 'No. This environment runs in clearly labeled Sandbox mode. Reservations run server-side date-conflict checks, and no live card or bank transfer is executed.',
  },
  {
    q: 'How does the Rentify AI Assistant find listings?',
    a: 'The AI Center calls a server-side Gemini endpoint (/api/ai/recommend) using your plain-language request and strictly matches items inside the live catalog.',
  },
  {
    q: 'Can I switch between Uzbek, Russian, and English?',
    a: 'Yes. Use the EN / RU / UZ language button in the top navigation bar. Your preference is saved in localStorage.',
  },
  {
    q: 'How are double bookings prevented?',
    a: 'When submitting a booking request, the Express backend checks existing non-cancelled reservations for date overlap before accepting the request (returning HTTP 409 on conflicts).',
  },
];

export function HelpCenterPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[900px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
            Support & trust
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#101828] dark:text-white">
            Help Center
          </h1>
        </div>

        <div className="divide-y divide-[#101828]/[0.08] dark:divide-white/[0.08] border-y border-[#101828]/[0.08] dark:border-white/[0.08]">
          {FAQS.map((faq, idx) => {
            const open = openIdx === idx;
            return (
              <div key={faq.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left text-base font-medium text-[#101828] dark:text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#667085] transition-transform duration-200 ${
                      open ? 'rotate-180 text-[#477BFF]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm text-[#667085] dark:text-slate-400 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
