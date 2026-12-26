import React, { useState } from 'react';
import { Check, Sparkles, Loader2 } from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { CATEGORIES, CITIES, getCategoryBySlug } from '../data/categories';
import { CategorySlug, Listing } from '../types/rentify';
import { ListingCard } from '../components/marketplace/ListingCard';

export function AddListingPage() {
  const { language, addListing, navigate, signedInName, showToast } = useApp();

  const [category, setCategory] = useState<CategorySlug>('tech');
  const [title, setTitle] = useState('Sony FX3 Cinema Package + 24–70mm GM II');
  const [city, setCity] = useState('Tashkent');
  const [district, setDistrict] = useState('Mirabad');
  const [pricePerDay, setPricePerDay] = useState(850000);
  const [depositUZS, setDepositUZS] = useState(2500000);
  const [description, setDescription] = useState(
    'Compact full-frame cinema rig ready for commercials and documentaries. Includes dual CFexpress Type A cards, top handle XLR unit, and V-mount power plate.',
  );
  const [deliveryAvailable, setDeliveryAvailable] = useState(true);
  const [instantBook, setInstantBook] = useState(true);
  const [aiBusy, setAiBusy] = useState(false);

  const catConfig = getCategoryBySlug(category) || CATEGORIES[2];

  const previewListing: Listing = {
    id: 'preview-draft',
    slug: 'preview-draft',
    category,
    subcategory: catConfig.subcategories[0],
    title: { en: title, ru: title, uz: title },
    description: { en: description, ru: description, uz: description },
    city,
    district,
    coordinates: { x: 60, y: 40, lat: 41.3, lng: 69.27 },
    pricePerDay: Number(pricePerDay) || 0,
    depositUZS: Number(depositUZS) || 0,
    rating: 5.0,
    reviewCount: 0,
    condition: 'Like New',
    instantBook,
    deliveryAvailable,
    deliveryFeeUZS: deliveryAvailable ? 110000 : 0,
    premium: false,
    trending: false,
    featured: false,
    image: catConfig.image,
    motif: catConfig.motif,
    specs: { condition: 'Like New', pickup: city },
    features: ['Handover Checklist', 'Verified Owner Draft'],
    addOns: [],
    cancellationPolicy: 'Flexible',
    owner: {
      id: 'own-current',
      name: signedInName || 'Demo Owner',
      city,
      verification: 'pending',
      memberSince: '2026',
      responseTime: '15 min',
      totalAssets: 1,
      initials: (signedInName || 'DO').slice(0, 2).toUpperCase(),
    },
    blockedDates: [],
    availabilityLabel: 'Newly listed',
  };

  const handleAIDraft = async () => {
    setAiBusy(true);
    try {
      const res = await fetch('/api/ai/create-listing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: `${title} in ${city}, ${district}. ${description}`, language }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'AI helper unavailable.', 'error');
      } else {
        if (data.title) setTitle(data.title);
        if (data.description) setDescription(data.description);
        if (data.suggestedDailyPriceUZS) setPricePerDay(Number(data.suggestedDailyPriceUZS));
        showToast('Draft polished with Rentify AI.', 'success');
      }
    } catch {
      showToast('Could not contact AI endpoint.', 'error');
    } finally {
      setAiBusy(false);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `lst-user-${Date.now()}`;
    addListing({
      ...previewListing,
      id,
      slug: id,
    });
    navigate('listing', id);
  };

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1300px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-2 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
            Owner studio
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#101828] dark:text-white">
            Publish a rentable asset
          </h1>
          <p className="text-sm text-[#667085] dark:text-slate-400">
            New listings are stored in your local sandbox catalog immediately and appear in Explore, Categories, and Map Explorer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-start">
          <form
            onSubmit={handlePublish}
            className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#667085] dark:text-slate-300">Category</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategorySlug)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name[language]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#667085] dark:text-slate-300">City</span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
                >
                  {CITIES.filter((c) => c !== 'All Uzbekistan').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#667085] dark:text-slate-300">
                  Listing title
                </span>
                <button
                  type="button"
                  onClick={handleAIDraft}
                  disabled={aiBusy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#477BFF] hover:underline"
                >
                  {aiBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>Polish with AI</span>
                </button>
              </div>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#667085] dark:text-slate-300">District</span>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#667085] dark:text-slate-300">
                  Daily rate (UZS)
                </span>
                <input
                  type="number"
                  min={10000}
                  step={10000}
                  required
                  value={pricePerDay}
                  onChange={(e) => setPricePerDay(Number(e.target.value))}
                  className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm font-mono tabular-nums text-[#101828] dark:text-white"
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-xs font-medium text-[#667085] dark:text-slate-300">
                  Refundable deposit (UZS)
                </span>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={depositUZS}
                  onChange={(e) => setDepositUZS(Number(e.target.value))}
                  className="w-full h-11 px-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm font-mono tabular-nums text-[#101828] dark:text-white"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#667085] dark:text-slate-300">
                Editorial description
              </span>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white"
              />
            </label>

            <div className="flex flex-wrap gap-6 text-xs font-medium text-[#101828] dark:text-slate-200">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={deliveryAvailable}
                  onChange={(e) => setDeliveryAvailable(e.target.checked)}
                  className="accent-[#477BFF]"
                />
                <span>Rentify Express delivery available</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={instantBook}
                  onChange={(e) => setInstantBook(e.target.checked)}
                  className="accent-[#477BFF]"
                />
                <span>Allow instant booking requests</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>Publish listing to catalog</span>
            </button>
          </form>

          {/* Live Card Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#667085]">
              Live catalog card preview
            </div>
            <ListingCard listing={previewListing} />
          </div>
        </div>
      </div>
    </div>
  );
}
