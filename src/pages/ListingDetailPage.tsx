import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageSquare,
  Share2,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { getCategoryBySlug } from '../data/categories';
import { daysBetween, formatUZS } from '../i18n/translations';
import { CategoryVisual } from '../components/visuals/CategoryVisual';
import { ListingCard } from '../components/marketplace/ListingCard';
import { PricingUnit } from '../types/rentify';
import { CINEMATIC_EASE, MagneticButton } from '../components/motion/MotionPrimitives';

export function ListingDetailPage({ listingId }: { listingId: string }) {
  const {
    listings,
    language,
    t,
    navigate,
    favorites,
    toggleFavorite,
    createBooking,
    signedInName,
    showToast,
  } = useApp();

  const listing = listings.find((l) => l.id === listingId) || listings[0];
  const category = getCategoryBySlug(listing.category);
  const isFav = favorites.includes(listing.id);

  const [activePhoto, setActivePhoto] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const [startDate, setStartDate] = useState('2027-01-03');
  const [endDate, setEndDate] = useState('2027-01-05');
  const [unit, setUnit] = useState<PricingUnit>('day');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [withDelivery, setWithDelivery] = useState(false);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedId, setConfirmedId] = useState('');

  // Calendar display month (Jan 2027 default so users can interactively click days)
  const [calMonthOffset, setCalMonthOffset] = useState(1);
  const baseDate = new Date(2026, 11 + calMonthOffset, 1);
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIdx = new Date(year, month, 1).getDay();
  const monthLabel = baseDate.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US', {
    month: 'long',
    year: 'numeric',
  });

  const gallery = listing.gallery?.length ? listing.gallery : listing.image ? [listing.image] : [];

  const durationDays = useMemo(() => daysBetween(startDate, endDate), [startDate, endDate]);

  const baseSubtotal = useMemo(() => {
    if (unit === 'hour' && listing.pricePerHour) return listing.pricePerHour * Math.max(4, durationDays * 4);
    if (unit === 'week' && listing.pricePerWeek) return Math.ceil(durationDays / 7) * listing.pricePerWeek;
    if (unit === 'month' && listing.pricePerMonth) return Math.ceil(durationDays / 30) * listing.pricePerMonth;
    return durationDays * listing.pricePerDay;
  }, [unit, durationDays, listing]);

  const addOnTotal = useMemo(() => {
    return selectedAddOns.reduce((sum, id) => {
      const found = listing.addOns.find((a) => a.id === id);
      if (!found) return sum;
      return sum + (found.perDay ? found.priceUZS * durationDays : found.priceUZS);
    }, 0);
  }, [selectedAddOns, listing.addOns, durationDays]);

  const deliveryFee = withDelivery && listing.deliveryAvailable ? listing.deliveryFeeUZS : 0;
  const serviceFee = Math.round((baseSubtotal + addOnTotal) * 0.07);
  const grandTotal = baseSubtotal + addOnTotal + deliveryFee + serviceFee;

  const similar = useMemo(
    () => listings.filter((l) => l.id !== listing.id && l.category === listing.category).slice(0, 3),
    [listings, listing.id, listing.category],
  );

  const handleDayClick = (iso: string) => {
    if (listing.blockedDates.includes(iso)) {
      showToast('This date is currently blocked by the owner.', 'error');
      return;
    }
    setErrorMsg('');
    if (!startDate || (startDate && endDate && startDate !== endDate)) {
      setStartDate(iso);
      setEndDate(iso);
    } else if (iso > startDate) {
      setEndDate(iso);
    } else {
      setStartDate(iso);
      setEndDate(iso);
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleBooking = async () => {
    setErrorMsg('');
    if (startDate >= endDate) {
      setErrorMsg('Please select an end date after your start date.');
      return;
    }
    setSubmitting(true);
    const result = await createBooking({
      listingId: listing.id,
      listingTitle: listing.title.en,
      listingCategory: listing.category,
      renterName: signedInName || 'Guest Member',
      ownerName: listing.owner.name,
      startDate,
      endDate,
      unit,
      durationCount: durationDays,
      addOnIds: selectedAddOns,
      subtotalUZS: baseSubtotal + addOnTotal,
      serviceFeeUZS: serviceFee,
      depositUZS: listing.depositUZS,
      deliveryFeeUZS: deliveryFee,
      totalUZS: grandTotal,
      notes,
    });
    setSubmitting(false);
    if (!result.ok) {
      setErrorMsg(result.error || 'Unable to submit booking.');
      return;
    }
    setConfirmedId(result.booking?.id || '');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Listing link copied to clipboard.', 'success');
  };

  return (
    <div className="min-h-screen pt-20 pb-28 bg-[#F7F8FA] dark:bg-[#0B1220]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => navigate('explore')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#667085] dark:text-slate-400 hover:text-[#101828] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.common.back} to catalog</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="h-9 px-3.5 rounded-lg border border-[#101828]/[0.1] dark:border-white/[0.1] text-xs font-medium text-[#101828] dark:text-white inline-flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(listing.id)}
              className="h-9 px-3.5 rounded-lg border border-[#101828]/[0.1] dark:border-white/[0.1] text-xs font-medium text-[#101828] dark:text-white inline-flex items-center gap-1.5"
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#D6B36A] text-[#D6B36A]' : ''}`} />
              <span>{isFav ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Title Header */}
        <div className="mb-7 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085] dark:text-slate-400">
            <span className="text-[#477BFF] font-medium">
              {category?.name[language] || listing.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{listing.subcategory}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {listing.city}, {listing.district}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#101828] dark:text-white leading-tight">
            {listing.title[language]}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#667085] dark:text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1 text-[#101828] dark:text-white font-semibold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#D6B36A] text-[#D6B36A]" />
              {listing.rating.toFixed(2)}
            </span>
            <span className="tabular-nums">
              ({listing.reviewCount} {t.common.reviews})
            </span>
            <span aria-hidden="true">·</span>
            <span>{listing.condition}</span>
            {listing.premium && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#D6B36A] font-medium">Private Edition</span>
              </>
            )}
          </div>
        </div>

        {/* Main Split Layout: Gallery & Details Left + Sticky Booking Engine Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-10">
            {/* Editorial Gallery */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => gallery.length > 0 && setZoomOpen(true)}
                className="w-full aspect-[16/10] rounded-2xl overflow-hidden block bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]"
              >
                <CategoryVisual
                  src={gallery[activePhoto]}
                  alt={listing.title[language]}
                  motif={listing.motif}
                />
              </button>
              {gallery.length > 1 && (
                <div className="flex gap-3">
                  {gallery.map((src, i) => (
                    <button
                      key={src + i}
                      type="button"
                      onClick={() => setActivePhoto(i)}
                      className={`w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                        activePhoto === i
                          ? 'border-[#477BFF]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <section className="space-y-3 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
              <h2 className="text-lg font-semibold text-[#101828] dark:text-white">Overview</h2>
              <p className="text-[15px] text-[#667085] dark:text-slate-300 leading-relaxed max-w-[68ch]">
                {listing.description[language]}
              </p>
            </section>

            {/* Category-Specific Technical Specifications */}
            <section className="space-y-4 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
              <h2 className="text-lg font-semibold text-[#101828] dark:text-white">
                Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Object.entries(listing.specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="p-4 rounded-xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]"
                  >
                    <div className="text-[11px] uppercase tracking-wider text-[#667085] dark:text-slate-400">
                      {key}
                    </div>
                    <div className="text-sm font-semibold text-[#101828] dark:text-white mt-1">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#101828] dark:text-slate-300">
                {listing.features.map((feat) => (
                  <span key={feat} className="inline-flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#477BFF]" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </section>

            {/* Interactive Availability Calendar */}
            <section className="space-y-4 pb-8 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#101828] dark:text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#477BFF]" />
                  <span>Availability calendar</span>
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCalMonthOffset((m) => Math.max(0, m - 1))}
                    className="w-8 h-8 rounded-lg border border-[#101828]/[0.1] dark:border-white/[0.1] flex items-center justify-center"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-medium min-w-[120px] text-center text-[#101828] dark:text-white">
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCalMonthOffset((m) => Math.min(6, m + 1))}
                    className="w-8 h-8 rounded-lg border border-[#101828]/[0.1] dark:border-white/[0.1] flex items-center justify-center"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] p-5">
                <div className="grid grid-cols-7 gap-1 mb-2 text-center text-[11px] font-mono text-[#667085]">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1.5">
                  {Array.from({ length: firstDayIdx }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                    const blocked = listing.blockedDates.includes(iso);
                    const isStart = iso === startDate;
                    const isEnd = iso === endDate;
                    const inRange = startDate && endDate && iso > startDate && iso < endDate;

                    return (
                      <button
                        key={iso}
                        type="button"
                        disabled={blocked}
                        onClick={() => handleDayClick(iso)}
                        className={`h-10 rounded-lg text-xs font-mono tabular-nums transition-all ${
                          blocked
                            ? 'text-[#667085]/40 line-through cursor-not-allowed'
                            : isStart || isEnd
                              ? 'bg-[#477BFF] text-white font-semibold shadow-sm'
                              : inRange
                                ? 'bg-[#477BFF]/15 text-[#477BFF] dark:text-[#8FB0FF]'
                                : 'text-[#101828] dark:text-slate-200 hover:bg-[#101828]/[0.06] dark:hover:bg-white/[0.08]'
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Owner & Protection Card */}
            <section className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#192438] text-[#D6B36A] font-semibold flex items-center justify-center shrink-0">
                  {listing.owner.initials}
                </div>
                <div>
                  <div className="font-semibold text-[#101828] dark:text-white flex items-center gap-2">
                    <span>{listing.owner.name}</span>
                    {listing.owner.verification === 'verified' && (
                      <ShieldCheck className="w-4 h-4 text-[#477BFF]" />
                    )}
                  </div>
                  <div className="text-xs text-[#667085] dark:text-slate-400">
                    {listing.owner.organization || listing.owner.city} · Response time ~{listing.owner.responseTime} · {listing.owner.totalAssets} assets
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="h-10 px-4 rounded-xl border border-[#101828]/[0.12] dark:border-white/[0.12] text-xs font-medium text-[#101828] dark:text-white inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message owner</span>
              </button>
            </section>
          </div>

          {/* RIGHT COLUMN — STICKY BOOKING PANEL */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] p-6 sm:p-7 space-y-5 shadow-[0_24px_60px_-24px_rgba(11,18,32,0.22)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
                <div>
                  <span className="font-mono text-2xl font-medium text-[#101828] dark:text-white tabular-nums">
                    {formatUZS(listing.pricePerDay)}
                  </span>
                  <span className="text-xs text-[#667085] ml-1.5">{t.common.perDay}</span>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#D6B36A]">
                  {t.common.sandboxBadge}
                </span>
              </div>

              {/* Rate Unit Switcher */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220]">
                {(['day', 'week', 'month'] as PricingUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`h-8 rounded-lg text-xs font-medium capitalize transition-colors ${
                      unit === u
                        ? 'bg-white dark:bg-[#192438] text-[#101828] dark:text-white shadow-sm'
                        : 'text-[#667085] dark:text-slate-400'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>

              {/* Date Inputs */}
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="text-[11px] text-[#667085] dark:text-slate-400">Start date</span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-xs font-mono text-[#101828] dark:text-white"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[11px] text-[#667085] dark:text-slate-400">End date</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.1] dark:border-white/[0.1] text-xs font-mono text-[#101828] dark:text-white"
                  />
                </label>
              </div>

              {/* Optional Add-ons */}
              {listing.addOns.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#101828] dark:text-slate-200">
                    Optional services
                  </div>
                  {listing.addOns.map((ao) => {
                    const checked = selectedAddOns.includes(ao.id);
                    return (
                      <label
                        key={ao.id}
                        className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#477BFF] bg-[#477BFF]/[0.06]'
                            : 'border-[#101828]/[0.08] dark:border-white/[0.08]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 text-xs text-[#101828] dark:text-slate-200">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddOn(ao.id)}
                            className="accent-[#477BFF]"
                          />
                          <span>{ao.name[language]}</span>
                        </div>
                        <span className="font-mono text-[11px] text-[#667085] dark:text-slate-300 tabular-nums">
                          +{formatUZS(ao.priceUZS)}
                          {ao.perDay ? '/d' : ''}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}

              {/* Express Delivery Toggle */}
              {listing.deliveryAvailable && (
                <label className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#101828]/[0.08] dark:border-white/[0.08] cursor-pointer">
                  <div className="flex items-center gap-2.5 text-xs text-[#101828] dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={withDelivery}
                      onChange={(e) => setWithDelivery(e.target.checked)}
                      className="accent-[#477BFF]"
                    />
                    <Truck className="w-3.5 h-3.5 text-[#477BFF]" />
                    <span>Rentify Express delivery</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#667085] dark:text-slate-300 tabular-nums">
                    +{formatUZS(listing.deliveryFeeUZS)}
                  </span>
                </label>
              )}

              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Pickup window or project note (optional)"
                className="w-full p-3 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/[0.08] dark:border-white/[0.08] text-xs text-[#101828] dark:text-white placeholder:text-[#667085] focus:outline-none focus:border-[#477BFF]"
              />

              {/* Animated Price Breakdown */}
              <div className="space-y-2 pt-3 border-t border-[#101828]/[0.08] dark:border-white/[0.08] text-xs">
                <div className="flex justify-between text-[#667085] dark:text-slate-400">
                  <span>Rental subtotal ({durationDays} days)</span>
                  <span className="font-mono tabular-nums text-[#101828] dark:text-slate-200">
                    {formatUZS(baseSubtotal)}
                  </span>
                </div>
                {addOnTotal > 0 && (
                  <div className="flex justify-between text-[#667085] dark:text-slate-400">
                    <span>Selected add-ons</span>
                    <span className="font-mono tabular-nums text-[#101828] dark:text-slate-200">
                      {formatUZS(addOnTotal)}
                    </span>
                  </div>
                )}
                {deliveryFee > 0 && (
                  <div className="flex justify-between text-[#667085] dark:text-slate-400">
                    <span>Express delivery</span>
                    <span className="font-mono tabular-nums text-[#101828] dark:text-slate-200">
                      {formatUZS(deliveryFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#667085] dark:text-slate-400">
                  <span>Platform service fee (7%)</span>
                  <span className="font-mono tabular-nums text-[#101828] dark:text-slate-200">
                    {formatUZS(serviceFee)}
                  </span>
                </div>
                <div className="flex justify-between text-[#667085] dark:text-slate-400">
                  <span>{t.common.deposit}</span>
                  <span className="font-mono tabular-nums">{formatUZS(listing.depositUZS)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#101828] dark:text-white pt-3 border-t border-[#101828]/[0.08] dark:border-white/[0.08]">
                  <span>Estimated total</span>
                  <motion.span
                    key={grandTotal}
                    initial={{ opacity: 0.5, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono tabular-nums text-[#477BFF]"
                  >
                    {formatUZS(grandTotal)}
                  </motion.span>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-600 dark:text-red-300">
                  {errorMsg}
                </div>
              )}

              {confirmedId ? (
                <div className="p-4 rounded-xl bg-[#477BFF]/10 border border-[#477BFF]/30 space-y-2 text-xs">
                  <div className="font-semibold text-[#101828] dark:text-white">
                    Sandbox request saved: {confirmedId}
                  </div>
                  <p className="text-[#667085] dark:text-slate-300">
                    No real payment was charged. Availability conflict checking ran server-side. Track or update this request inside your Dashboard.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard')}
                    className="text-[#477BFF] font-medium hover:underline"
                  >
                    Open Dashboard →
                  </button>
                </div>
              ) : (
                <MagneticButton
                  disabled={submitting}
                  onClick={handleBooking}
                  className="w-full h-12 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] disabled:opacity-60 text-white text-sm font-medium transition-colors"
                >
                  {submitting
                    ? 'Checking availability...'
                    : listing.instantBook
                      ? 'Submit reservation request (sandbox)'
                      : 'Request owner approval (sandbox)'}
                </MagneticButton>
              )}

              <p className="text-[11px] text-[#667085] dark:text-slate-500 text-center">
                Cancellation policy: {listing.cancellationPolicy} · No live card charged in sandbox mode.
              </p>
            </div>
          </aside>
        </div>

        {/* Similar Listings */}
        {similar.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#101828]/[0.08] dark:border-white/[0.08]">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#101828] dark:text-white mb-8">
              Similar assets
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {similar.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {zoomOpen && gallery[activePhoto] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B1220]/95 flex items-center justify-center p-6"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center"
              aria-label="Close zoom"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
              src={gallery[activePhoto]}
              alt={listing.title[language]}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
