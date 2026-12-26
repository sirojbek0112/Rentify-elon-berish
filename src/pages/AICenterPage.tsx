import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { formatUZS } from '../i18n/translations';
import { ListingCard } from '../components/marketplace/ListingCard';
import { AICreatedListingResponse, AIRecommendationResponse } from '../types/rentify';
import { CINEMATIC_EASE, MagneticButton } from '../components/motion/MotionPrimitives';

const STARTER_PROMPTS = [
  'I need a cinema camera, wireless audio, and a daylight studio in Tashkent for 2 days under 7,500,000 UZS.',
  'Weekend family mountain retreat in Chimgan with heated pool for 8 guests.',
  'Executive electric sedan with chauffeur for 1 day in Tashkent.',
  'Heavy excavator with operator for foundation digging in Tashkent.',
];

export function AICenterPage() {
  const { language, listings, navigate } = useApp();
  const [tab, setTab] = useState<'matcher' | 'creator'>('matcher');

  // Matcher state
  const [query, setQuery] = useState(STARTER_PROMPTS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AIRecommendationResponse | null>(null);

  // Listing creator state
  const [creatorPrompt, setCreatorPrompt] = useState(
    'DJI Inspire 3 cinema drone with Zenmuse X9-8K camera, 4 batteries, and hard case in Tashkent, excellent condition.',
  );
  const [creatorLoading, setCreatorLoading] = useState(false);
  const [creatorError, setCreatorError] = useState('');
  const [creatorResult, setCreatorResult] = useState<AICreatedListingResponse | null>(null);

  const runMatcher = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, language }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'AI service returned an error.');
        setResult(null);
      } else {
        setResult(data as AIRecommendationResponse);
      }
    } catch {
      setError('Could not reach the Rentify server endpoint.');
    } finally {
      setLoading(false);
    }
  };

  const runCreator = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setCreatorError('');
    setCreatorLoading(true);
    try {
      const res = await fetch('/api/ai/create-listing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: creatorPrompt, language }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCreatorError(data.error || 'AI Listing Studio returned an error.');
        setCreatorResult(null);
      } else {
        setCreatorResult(data as AICreatedListingResponse);
      }
    } catch {
      setCreatorError('Could not reach the Rentify server endpoint.');
    } finally {
      setCreatorLoading(false);
    }
  };

  const matchedListings = result
    ? result.matchedListingIds
        .map((id) => listings.find((l) => l.id === id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x))
    : [];

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D6B36A]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Server-side Gemini AI</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#101828] dark:text-white tracking-tight">
            Rentify AI Center
          </h1>
          <p className="text-[15px] text-[#667085] dark:text-slate-400 leading-relaxed">
            Describe a rental brief in plain language to match real catalog listings, or draft editorial listing copy and pricing guidance for your own assets.
          </p>
        </div>

        {/* Segmented Tab Control */}
        <div className="my-7 inline-flex p-1 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]">
          {(
            [
              { id: 'matcher', label: 'Rental Kit Matcher', Icon: Sparkles },
              { id: 'creator', label: 'AI Listing Creator', Icon: Wand2 },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors ${
                tab === id
                  ? 'text-white'
                  : 'text-[#667085] dark:text-slate-300 hover:text-[#101828] dark:hover:text-white'
              }`}
            >
              {tab === id && (
                <motion.span
                  layoutId="ai-tab-pill"
                  transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
                  className="absolute inset-0 rounded-lg bg-[#477BFF]"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        {tab === 'matcher' ? (
          <div className="space-y-8">
            <form
              onSubmit={runMatcher}
              className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-6 space-y-4"
            >
              <textarea
                rows={3}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe what you need, city, duration, and budget..."
                className="w-full p-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.08] dark:border-white/[0.08] text-sm text-[#101828] dark:text-white focus:outline-none focus:border-[#477BFF]"
              />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {STARTER_PROMPTS.slice(0, 3).map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setQuery(prompt)}
                      className="text-[11px] px-2.5 py-1.5 rounded-lg bg-[#F7F8FA] dark:bg-[#192438] text-[#667085] dark:text-slate-300 hover:text-[#477BFF] transition-colors max-w-[220px] truncate"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
                <MagneticButton
                  type="submit"
                  disabled={loading}
                  className="h-11 px-6 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center gap-2 shrink-0"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{loading ? 'Analyzing...' : 'Match catalog'}</span>
                </MagneticButton>
              </div>
            </form>

            {error && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-sm text-amber-800 dark:text-amber-200">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
                className="space-y-8"
              >
                <div className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-6 space-y-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
                    <div>
                      <div className="text-xs font-mono text-[#D6B36A] uppercase tracking-wider mb-1">
                        AI Recommendation Summary
                      </div>
                      <p className="text-sm text-[#101828] dark:text-slate-100 leading-relaxed max-w-2xl">
                        {result.summary}
                      </p>
                    </div>
                    <div className="shrink-0 text-left md:text-right">
                      <div className="text-[11px] text-[#667085]">Estimated total (incl. 7% fee)</div>
                      <div className="font-mono text-xl font-semibold text-[#477BFF] tabular-nums">
                        {formatUZS(result.estimatedTotalUZS)}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#667085] dark:text-slate-400">
                    <div>
                      <span className="font-semibold text-[#101828] dark:text-slate-200 block mb-1">
                        Fee breakdown note
                      </span>
                      {result.feeBreakdownNote}
                    </div>
                    <div>
                      <span className="font-semibold text-[#101828] dark:text-slate-200 block mb-1">
                        Alternatives & caveats
                      </span>
                      {result.alternativesNote} {result.caveat}
                    </div>
                  </div>
                </div>

                {matchedListings.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {matchedListings.map((item) => (
                      <ListingCard key={item.id} listing={item} compact />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <form
              onSubmit={runCreator}
              className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-6 space-y-4"
            >
              <label className="block space-y-2">
                <span className="text-xs font-medium text-[#667085] dark:text-slate-300">
                  Describe the asset you want to rent out
                </span>
                <textarea
                  rows={3}
                  value={creatorPrompt}
                  onChange={(e) => setCreatorPrompt(e.target.value)}
                  className="w-full p-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.08] dark:border-white/[0.08] text-sm text-[#101828] dark:text-white focus:outline-none focus:border-[#477BFF]"
                />
              </label>
              <div className="flex justify-end">
                <MagneticButton
                  type="submit"
                  disabled={creatorLoading}
                  className="h-11 px-6 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] disabled:opacity-60 text-white text-sm font-medium inline-flex items-center gap-2"
                >
                  {creatorLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                  <span>{creatorLoading ? 'Drafting...' : 'Generate listing draft'}</span>
                </MagneticButton>
              </div>
            </form>

            {creatorError && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-sm text-amber-800 dark:text-amber-200">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{creatorError}</span>
              </div>
            )}

            {creatorResult && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-7 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#101828]/[0.08] dark:border-white/[0.08] pb-4">
                  <div>
                    <div className="text-xs font-mono text-[#D6B36A] uppercase tracking-wider">
                      {creatorResult.category} · {creatorResult.subcategory}
                    </div>
                    <h3 className="font-display text-2xl font-medium text-[#101828] dark:text-white mt-1">
                      {creatorResult.title}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <div className="text-[11px] text-[#667085]">Suggested daily guidance</div>
                    <div className="font-mono text-xl font-semibold text-[#477BFF] tabular-nums">
                      {formatUZS(creatorResult.suggestedDailyPriceUZS)}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#667085] dark:text-slate-300 leading-relaxed">
                  {creatorResult.description}
                </p>
                <div className="text-xs text-[#667085] dark:text-slate-400 space-y-1">
                  <p>
                    <strong className="text-[#101828] dark:text-slate-200">Pricing note:</strong>{' '}
                    {creatorResult.pricingExplanation}
                  </p>
                  <p className="italic">{creatorResult.caveat}</p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#101828]/[0.08] dark:border-white/[0.08]">
                  <span className="text-xs text-[#667085]">
                    Tags: {creatorResult.tags.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('add-listing')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#477BFF]"
                  >
                    <span>Open Listing Publisher</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
