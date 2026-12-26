import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Heart, Star } from 'lucide-react';
import { Listing } from '../../types/rentify';
import { useApp } from '../layout/AppContext';
import { formatUZS } from '../../i18n/translations';
import { CategoryVisual } from '../visuals/CategoryVisual';
import { TiltCard } from '../motion/MotionPrimitives';
import { getCategoryBySlug } from '../../data/categories';

export function ListingCard({
  listing,
  compact = false,
}: {
  listing: Listing;
  compact?: boolean;
}) {
  const { language, t, navigate, favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(listing.id);
  const cat = getCategoryBySlug(listing.category);

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(listing.id);
  };

  return (
    <TiltCard maxTilt={3.5}>
      <article
        onClick={() => navigate('listing', listing.id)}
        className="group h-full flex flex-col cursor-pointer rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_50px_-20px_rgba(11,18,32,0.35)] dark:hover:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.6)]"
      >
        <div className={`relative overflow-hidden ${compact ? 'aspect-[4/3]' : 'aspect-[4/3]'}`}>
          <CategoryVisual
            src={listing.image}
            alt={listing.title[language]}
            motif={listing.motif}
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-transparent pointer-events-none" />

          <button
            type="button"
            onClick={handleFav}
            aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0B1220]/55 hover:bg-[#0B1220]/80 backdrop-blur-md flex items-center justify-center text-white transition-colors"
          >
            <motion.span
              key={String(isFav)}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            >
              <Heart
                className={`w-4 h-4 ${isFav ? 'fill-[#D6B36A] text-[#D6B36A]' : 'text-white'}`}
              />
            </motion.span>
          </button>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-white/90 tracking-wide">
            <span>
              {cat ? cat.shortName[language] : listing.category}
              <span className="mx-1.5 opacity-60">·</span>
              {listing.city}
            </span>
            {listing.premium && (
              <span className="font-mono text-[#D6B36A] tracking-[0.12em] uppercase text-[10px]">
                Private Edition
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col flex-1 p-5 gap-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[16px] font-semibold text-[#101828] dark:text-white leading-snug line-clamp-2 group-hover:text-[#477BFF] transition-colors">
              {listing.title[language]}
            </h3>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#667085] group-hover:text-[#477BFF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="flex items-center gap-2 text-xs text-[#667085] dark:text-slate-400">
            <span className="inline-flex items-center gap-1 text-[#101828] dark:text-slate-200 font-medium tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#D6B36A] text-[#D6B36A]" />
              {listing.rating.toFixed(2)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {listing.reviewCount} {t.common.reviews}
            </span>
            {listing.deliveryAvailable && (
              <>
                <span aria-hidden="true">·</span>
                <span>{t.common.delivery}</span>
              </>
            )}
          </div>

          <div className="mt-auto pt-4 border-t border-[#101828]/[0.07] dark:border-white/[0.07] flex items-baseline justify-between gap-2">
            <div>
              <span className="font-mono text-[15px] font-medium text-[#101828] dark:text-white tabular-nums">
                {formatUZS(listing.pricePerDay)}
              </span>
              <span className="text-xs text-[#667085] dark:text-slate-400 ml-1">
                {t.common.perDay}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#477BFF] dark:text-[#6B96FF]">
              {listing.owner.verification === 'verified' ? t.common.verified : listing.availabilityLabel}
            </span>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
