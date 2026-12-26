import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { CategoryVisual } from '../components/visuals/CategoryVisual';
import { ListingCard } from '../components/marketplace/ListingCard';
import { RevealBlock } from '../components/motion/MotionPrimitives';

export function CategoriesPage() {
  const { language, navigate, listings } = useApp();

  return (
    <div className="min-h-screen pt-24 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 pb-12 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
            Ecosystem directory
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#101828] dark:text-white tracking-tight">
            All twelve verticals.
          </h1>
          <p className="text-[15px] text-[#667085] dark:text-slate-400 leading-relaxed">
            Built on a configurable category engine supporting tailored specifications, hourly/daily/monthly pricing rules, and dedicated availability calendars.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-12">
          {CATEGORIES.map((cat, idx) => {
            const count = listings.filter((l) => l.category === cat.slug).length;
            return (
              <RevealBlock key={cat.slug} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => navigate('category', cat.slug)}
                  className="group w-full h-full flex flex-col text-left rounded-2xl overflow-hidden bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] hover:border-[#477BFF]/50 transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <CategoryVisual
                      src={cat.image}
                      alt={cat.name[language]}
                      motif={cat.motif}
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/75 via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-4 font-mono text-xs text-[#D6B36A]">
                      {cat.index}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-2xl font-medium text-[#101828] dark:text-white group-hover:text-[#477BFF] transition-colors">
                        {cat.name[language]}
                      </h2>
                      <ArrowUpRight className="w-4 h-4 text-[#667085] group-hover:text-[#477BFF]" />
                    </div>
                    <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">
                      {cat.description[language]}
                    </p>
                    <div className="mt-auto pt-4 text-xs text-[#667085] dark:text-slate-400 border-t border-[#101828]/[0.06] dark:border-white/[0.06] flex items-center justify-between">
                      <span>{cat.subcategories.slice(0, 3).join(' · ')}</span>
                      <span className="font-mono text-[#101828] dark:text-white tabular-nums">
                        {count} listed
                      </span>
                    </div>
                  </div>
                </button>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CategoryDetailPage({ slug }: { slug: string }) {
  const { language, listings, navigate, t } = useApp();
  const category = getCategoryBySlug(slug) || CATEGORIES[0];
  const [subFilter, setSubFilter] = useState<string>('all');

  const categoryListings = useMemo(() => {
    return listings.filter((l) => {
      if (l.category !== category.slug) return false;
      if (subFilter !== 'all' && l.subcategory !== subFilter) return false;
      return true;
    });
  }, [listings, category.slug, subFilter]);

  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#F7F8FA] dark:bg-[#0B1220]">
      {/* Category Hero Banner */}
      <div className="relative h-[300px] sm:h-[360px] w-full overflow-hidden bg-[#0B1220]">
        <CategoryVisual
          src={category.image}
          alt={category.name[language]}
          motif={category.motif}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/55 to-[#0B1220]/35" />
        <div className="absolute inset-0 max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col justify-end pb-10 text-white">
          <button
            type="button"
            onClick={() => navigate('categories')}
            className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-white mb-5 w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.nav.categories}</span>
          </button>
          <div className="font-mono text-xs text-[#D6B36A] tracking-[0.2em] mb-2">
            {category.index} · Default unit: {category.defaultUnit}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-medium">{category.name[language]}</h1>
          <p className="text-sm sm:text-base text-white/78 max-w-2xl mt-2">
            {category.description[language]}
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-10">
        {/* Subcategory interactive filter buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                subFilter === 'all'
                  ? 'bg-[#477BFF] text-white'
                  : 'bg-white dark:bg-[#141C2B] text-[#667085] dark:text-slate-300 border border-[#101828]/[0.08] dark:border-white/[0.08]'
              }`}
            >
              All
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubFilter(sub)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                  subFilter === sub
                    ? 'bg-[#477BFF] text-white'
                    : 'bg-white dark:bg-[#141C2B] text-[#667085] dark:text-slate-300 border border-[#101828]/[0.08] dark:border-white/[0.08]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate('add-listing')}
            className="text-xs font-medium text-[#477BFF] hover:underline whitespace-nowrap"
          >
            List an asset in {category.shortName[language]} →
          </button>
        </div>

        {/* Category Schema Note */}
        <div className="py-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#667085] dark:text-slate-400">
          <span className="font-medium text-[#101828] dark:text-slate-200">Structured fields:</span>
          {category.specFields.map((sf) => (
            <span key={sf.key}>{sf.label[language]}</span>
          ))}
        </div>

        {categoryListings.length === 0 ? (
          <div className="py-20 text-center rounded-2xl border border-[#101828]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#141C2B] space-y-3">
            <p className="text-sm text-[#101828] dark:text-white font-medium">
              No assets published under this subcategory yet.
            </p>
            <button
              type="button"
              onClick={() => setSubFilter('all')}
              className="h-9 px-4 rounded-lg bg-[#477BFF] text-white text-xs font-medium"
            >
              Show all in {category.shortName[language]}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
            {categoryListings.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
