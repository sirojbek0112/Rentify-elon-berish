import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookmarkPlus, Map as MapIcon, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { CATEGORIES, CITIES } from '../data/categories';
import { ListingCard } from '../components/marketplace/ListingCard';
import { formatShortUZS } from '../i18n/translations';
import { CategorySlug } from '../types/rentify';
import { CINEMATIC_EASE } from '../components/motion/MotionPrimitives';

export function ExplorePage() {
  const {
    listings,
    language,
    t,
    searchFilters,
    setSearchFilters,
    navigate,
    addSavedSearch,
  } = useApp();

  const [maxPrice, setMaxPrice] = useState(8000000);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc' | 'rating'>('relevance');
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [instantOnly, setInstantOnly] = useState(false);
  const [premiumOnly, setPremiumOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchFilters.query.trim().toLowerCase();
    let list = listings.filter((l) => {
      if (searchFilters.category !== 'all' && l.category !== searchFilters.category) return false;
      if (searchFilters.city !== 'All Uzbekistan' && l.city !== searchFilters.city) return false;
      if (l.pricePerDay > maxPrice) return false;
      if (deliveryOnly && !l.deliveryAvailable) return false;
      if (instantOnly && !l.instantBook) return false;
      if (premiumOnly && !l.premium) return false;
      if (q) {
        const hay = `${l.title.en} ${l.title.ru} ${l.title.uz} ${l.city} ${l.district} ${l.category} ${l.subcategory} ${l.description.en}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [listings, searchFilters, maxPrice, deliveryOnly, instantOnly, premiumOnly, sortBy]);

  const resetAll = () => {
    setSearchFilters({ query: '', city: 'All Uzbekistan', category: 'all' });
    setMaxPrice(8000000);
    setDeliveryOnly(false);
    setInstantOnly(false);
    setPremiumOnly(false);
    setSortBy('relevance');
  };

  const handleSaveSearch = () => {
    const catLabel = searchFilters.category === 'all' ? 'All' : searchFilters.category;
    addSavedSearch({
      label: searchFilters.query || `${catLabel} in ${searchFilters.city}`,
      query: searchFilters.query,
      category: searchFilters.category,
      city: searchFilters.city,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Page Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
              Global discovery
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#101828] dark:text-white tracking-tight">
              {t.nav.explore}
            </h1>
            <p className="text-sm text-[#667085] dark:text-slate-400">
              <span className="font-mono tabular-nums text-[#101828] dark:text-white font-medium">
                {filtered.length}
              </span>{' '}
              assets matching your selection across Uzbekistan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSaveSearch}
              className="h-10 px-4 rounded-xl border border-[#101828]/[0.12] dark:border-white/[0.12] text-xs font-medium text-[#101828] dark:text-white hover:border-[#477BFF] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <BookmarkPlus className="w-3.5 h-3.5 text-[#477BFF]" />
              <span>Save search</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('map')}
              className="h-10 px-4 rounded-xl bg-[#101828] dark:bg-white text-white dark:text-[#101828] text-xs font-medium inline-flex items-center gap-2 whitespace-nowrap"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Map view</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="py-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 h-12 px-4 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] flex items-center gap-3">
              <Search className="w-4 h-4 text-[#667085]" />
              <input
                type="text"
                value={searchFilters.query}
                onChange={(e) => setSearchFilters({ query: e.target.value })}
                placeholder={t.hero.searchPlaceholder}
                className="flex-1 bg-transparent text-sm text-[#101828] dark:text-white placeholder:text-[#667085] focus:outline-none"
              />
            </div>

            <select
              value={searchFilters.city}
              onChange={(e) => setSearchFilters({ city: e.target.value })}
              aria-label="Filter by city"
              className="h-12 px-4 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white focus:outline-none"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort results"
              className="h-12 px-4 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] text-sm text-[#101828] dark:text-white focus:outline-none"
            >
              <option value="relevance">Sort: Curated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>

            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`h-12 px-4 rounded-xl border text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                filtersOpen
                  ? 'bg-[#477BFF] text-white border-[#477BFF]'
                  : 'bg-white dark:bg-[#141C2B] text-[#101828] dark:text-white border-[#101828]/[0.1] dark:border-white/[0.1]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Horizontal Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['all', ...CATEGORIES.map((c) => c.slug)] as const).map((slug) => {
              const active = searchFilters.category === slug;
              const label =
                slug === 'all'
                  ? 'All verticals'
                  : CATEGORIES.find((c) => c.slug === slug)?.shortName[language] || slug;
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setSearchFilters({ category: slug as CategorySlug | 'all' })}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#101828] dark:bg-[#477BFF] text-white'
                      : 'bg-white dark:bg-[#141C2B] text-[#667085] dark:text-slate-300 border border-[#101828]/[0.08] dark:border-white/[0.08] hover:text-[#101828] dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Collapsible Advanced Filters Drawer */}
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
              className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.09] dark:border-white/[0.09] p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center"
            >
              <div className="md:col-span-2 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-[#667085] dark:text-slate-400">Maximum daily rate</span>
                  <span className="font-mono font-medium text-[#101828] dark:text-white tabular-nums">
                    {formatShortUZS(maxPrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min={300000}
                  max={8000000}
                  step={100000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#477BFF]"
                />
              </div>
              <div className="flex flex-wrap gap-4 md:col-span-2 text-xs font-medium text-[#101828] dark:text-slate-200">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={deliveryOnly}
                    onChange={(e) => setDeliveryOnly(e.target.checked)}
                    className="accent-[#477BFF]"
                  />
                  <span>Express delivery</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={instantOnly}
                    onChange={(e) => setInstantOnly(e.target.checked)}
                    className="accent-[#477BFF]"
                  />
                  <span>Instant book</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={premiumOnly}
                    onChange={(e) => setPremiumOnly(e.target.checked)}
                    className="accent-[#477BFF]"
                  />
                  <span>Private edition</span>
                </label>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-[#477BFF] ml-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.common.resetFilters}</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center rounded-2xl border border-[#101828]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141C2B] space-y-4">
            <p className="text-base font-medium text-[#101828] dark:text-white">
              {t.common.noResults}
            </p>
            <p className="text-sm text-[#667085] dark:text-slate-400">
              Try expanding your budget, switching city, or asking Rentify AI for alternatives.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={resetAll}
                className="h-10 px-5 rounded-xl bg-[#477BFF] text-white text-sm font-medium"
              >
                {t.common.resetFilters}
              </button>
              <button
                type="button"
                onClick={() => navigate('ai')}
                className="h-10 px-5 rounded-xl border border-[#101828]/15 dark:border-white/15 text-sm font-medium text-[#101828] dark:text-white"
              >
                Ask AI Center
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25), ease: CINEMATIC_EASE }}
              >
                <ListingCard listing={item} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
