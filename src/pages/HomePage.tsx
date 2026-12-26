import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useApp } from '../components/layout/AppContext';
import { CATEGORIES, CITIES, IMG_HERO_PENTHOUSE } from '../data/categories';
import { COMMUNITY_GUIDES } from '../data/listings';
import { ListingCard } from '../components/marketplace/ListingCard';
import { CategoryVisual } from '../components/visuals/CategoryVisual';
import {
  AnimatedCounter,
  CINEMATIC_EASE,
  MagneticButton,
  ParallaxImage,
  RevealBlock,
  TextReveal,
} from '../components/motion/MotionPrimitives';

const HeroAmbient3D = lazy(() => import('../components/visuals/HeroAmbient3D'));

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { language, t, listings, navigate, setSearchFilters, showToast } = useApp();
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '22%']);
  const heroBgScale = useTransform(heroScroll, [0, 1], [1.03, 1.12]);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.72], [1, 0]);

  const journeyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReduced || !journeyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.journey-step', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: journeyRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, journeyRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const [query, setQuery] = useState('');
  const [city, setCity] = useState<string>('All Uzbekistan');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredListings = useMemo(
    () => listings.filter((l) => l.featured).slice(0, 6),
    [listings],
  );
  const premiumListings = useMemo(
    () => listings.filter((l) => l.premium).slice(0, 2),
    [listings],
  );
  const avgRating = useMemo(() => {
    if (!listings.length) return 0;
    return listings.reduce((acc, l) => acc + l.rating, 0) / listings.length;
  }, [listings]);
  const activeCities = useMemo(() => new Set(listings.map((l) => l.city)).size, [listings]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters({ query, city, category: 'all' });
    navigate('explore');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Subscribed to Rentify dispatches (sandbox).', 'success');
  };

  const journeySteps = [
    {
      num: '01',
      title: { en: 'Discover with precision', ru: 'Точный подбор', uz: 'Aniq tanlov' },
      body: {
        en: 'Filter across 12 asset verticals by city, verified owners, hourly or monthly rates, and technical specifications.',
        ru: 'Фильтруйте 12 категорий по городу, проверенным владельцам, сроку и техническим параметрам.',
        uz: '12 ta kategoriya boʻylab shahar, tasdiqlangan egalar va texnik xususiyatlar asosida qidiring.',
      },
    },
    {
      num: '02',
      title: { en: 'Reserve with clear rules', ru: 'Прозрачное бронирование', uz: 'Shaffof bron qilish' },
      body: {
        en: 'Review date-conflict checked availability, refundable deposit rules, add-ons, and cancellation policies up front.',
        ru: 'Проверяйте свободные даты, условия депозита, дополнительные опции и правила отмены до подтверждения.',
        uz: 'Band boʻlmagan sanalar, depozit shartlari va bekor qilish qoidalarini oldindan koʻring.',
      },
    },
    {
      num: '03',
      title: { en: 'Digital handover & Express', ru: 'Цифровая передача и Express', uz: 'Raqamli topshirish va Express' },
      body: {
        en: 'Schedule Rentify Express delivery or inspect on pickup with timestamped checklists protecting both sides.',
        ru: 'Заказывайте доставку Rentify Express или принимайте актив по цифровому акту с фотофиксацией.',
        uz: 'Rentify Express yetkazib berish yoki raqamli tekshiruv roʻyxati bilan xavfsiz qabul qiling.',
      },
    },
    {
      num: '04',
      title: { en: 'Scale as an owner or fleet', ru: 'Растите как владелец или парк', uz: 'Aktivlaringizdan daromad oling' },
      body: {
        en: 'Track occupancy, accept requests, coordinate corporate invoices, or swap idle gear via Rentify Exchange.',
        ru: 'Контролируйте загрузку, принимайте заявки, выставляйте счета и обменивайтесь техникой в Rentify Exchange.',
        uz: 'Bandlikni kuzating, soʻrovlarni qabul qiling va Rentify Exchange orqali almashing.',
      },
    },
  ];

  return (
    <div className="bg-[#F7F8FA] dark:bg-[#0B1220]">
      {/* SECTION 1 — CINEMATIC FULL-BLEED HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#0B1220] text-white"
      >
        <motion.div
          style={prefersReduced ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={IMG_HERO_PENTHOUSE}
            alt="Illuminated modern Tashkent skyline seen from a glass penthouse terrace"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/55 to-[#0B1220]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/80 via-[#0B1220]/35 to-transparent" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { opacity: heroTextOpacity }}
          className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pb-16"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
            className="text-xs font-mono tracking-[0.22em] uppercase text-[#D6B36A] mb-5"
          >
            {t.hero.kicker}
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.08, ease: CINEMATIC_EASE }}
            className="font-display font-medium leading-[1.06] tracking-[-0.02em] text-white max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.16, ease: CINEMATIC_EASE }}
            className="mt-5 text-[15px] sm:text-[17px] text-white/80 max-w-xl leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Animated Global Search Bar */}
          <motion.form
            onSubmit={handleHeroSearch}
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: CINEMATIC_EASE }}
            className="mt-8 max-w-3xl rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-2xl"
          >
            <div className="flex-1 flex items-center gap-3 px-4 h-12">
              <Search className="w-4 h-4 text-white/70 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="w-full bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
              />
            </div>

            <div className="h-[1px] sm:h-7 w-full sm:w-[1px] bg-white/15" />

            <div className="flex items-center gap-2 px-4 h-12 sm:w-48">
              <MapPin className="w-4 h-4 text-[#D6B36A] shrink-0" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                aria-label="Select city"
                className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c} className="bg-[#0B1220] text-white">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <MagneticButton
              type="submit"
              className="h-12 px-7 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
            >
              <span>{t.hero.searchCta}</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </motion.form>

          {/* Subtle category shortcuts & secondary CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/75"
          >
            {CATEGORIES.slice(0, 5).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate('category', cat.slug)}
                className="hover:text-white transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#D6B36A]"
              >
                {cat.shortName[language]}
              </button>
            ))}
            <span className="hidden sm:inline text-white/25">|</span>
            <button
              type="button"
              onClick={() => navigate('add-listing')}
              className="text-[#D6B36A] hover:text-white transition-colors font-medium"
            >
              {t.hero.listCta} →
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* REAL CATALOG METRICS STRIP (computed dynamically from catalog state, no invented vanity claims) */}
      <section className="border-b border-[#101828]/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0B1220]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-[#101828] dark:text-white">
              <AnimatedCounter value={listings.length} />
            </div>
            <div className="text-xs text-[#667085] dark:text-slate-400 mt-1">{t.hero.statsAssets}</div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-[#101828] dark:text-white">
              <AnimatedCounter value={CATEGORIES.length} />
            </div>
            <div className="text-xs text-[#667085] dark:text-slate-400 mt-1">{t.hero.statsCategories}</div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-[#101828] dark:text-white">
              <AnimatedCounter value={activeCities} />
            </div>
            <div className="text-xs text-[#667085] dark:text-slate-400 mt-1">{t.hero.statsCities}</div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-[#D6B36A]">
              <AnimatedCounter value={avgRating} decimals={2} />
            </div>
            <div className="text-xs text-[#667085] dark:text-slate-400 mt-1">{t.hero.statsRating}</div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — TWELVE VERTICALS BENTO SHOWCASE */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-3">
            <TextReveal
              text={t.home.categoriesTitle}
              className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white tracking-tight"
            />
            <p className="text-[15px] text-[#667085] dark:text-slate-400 leading-relaxed">
              {t.home.categoriesSub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('categories')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#477BFF] hover:text-[#3568EB] whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewAllCategories}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Asymmetric Bento Grid for featured 5 photography categories */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {CATEGORIES.slice(0, 5).map((cat, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7 aspect-[16/10]'
                : idx === 1
                  ? 'md:col-span-5 aspect-[4/3] md:aspect-auto'
                  : 'md:col-span-4 aspect-[4/3]';
            return (
              <RevealBlock key={cat.slug} delay={idx * 0.06} className={spanClass}>
                <button
                  type="button"
                  onClick={() => navigate('category', cat.slug)}
                  className="group relative w-full h-full rounded-2xl overflow-hidden text-left block bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]"
                >
                  <CategoryVisual
                    src={cat.image}
                    alt={cat.name[language]}
                    motif={cat.motif}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] text-[#D6B36A] tracking-[0.18em] mb-1.5">
                        {cat.index}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl text-white font-medium">
                        {cat.name[language]}
                      </h3>
                      <p className="text-xs text-white/75 mt-1.5 max-w-sm line-clamp-2">
                        {cat.description[language]}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0 group-hover:bg-[#477BFF] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </RevealBlock>
            );
          })}
        </div>

        {/* Clean editorial row for remaining 7 verticals */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-l border-[#101828]/[0.08] dark:border-white/[0.08] rounded-xl overflow-hidden">
          {CATEGORIES.slice(5).map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => navigate('category', cat.slug)}
              className="group p-5 text-left bg-white dark:bg-[#141C2B] hover:bg-[#F7F8FA] dark:hover:bg-[#192438] border-r border-b border-[#101828]/[0.08] dark:border-white/[0.08] transition-colors"
            >
              <div className="font-mono text-[11px] text-[#667085] dark:text-slate-500 mb-2">
                {cat.index}
              </div>
              <div className="text-sm font-semibold text-[#101828] dark:text-white group-hover:text-[#477BFF] transition-colors">
                {cat.shortName[language]}
              </div>
              <div className="text-[11px] text-[#667085] dark:text-slate-400 mt-1">
                {cat.subcategories.length} types
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 3 — FEATURED EDITORIAL COLLECTION */}
      <section className="bg-white dark:bg-[#141C2B]/60 border-y border-[#101828]/[0.08] dark:border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl space-y-3">
              <TextReveal
                text={t.home.featuredTitle}
                className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white tracking-tight"
              />
              <p className="text-[15px] text-[#667085] dark:text-slate-400 leading-relaxed">
                {t.home.featuredSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#477BFF] hover:text-[#3568EB] whitespace-nowrap shrink-0"
            >
              <span>{t.home.exploreAll}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredListings.map((listing, idx) => (
              <RevealBlock key={listing.id} delay={idx * 0.05}>
                <ListingCard listing={listing} />
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — GSAP SCROLL-TRIGGERED STORYTELLING */}
      <section ref={journeyRef} className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#477BFF]">
              How it works
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white leading-tight">
              {t.home.howTitle}
            </h2>
            <p className="text-[15px] text-[#667085] dark:text-slate-400 leading-relaxed">
              {t.home.howSub}
            </p>
            <div className="pt-2 flex items-center gap-4">
              <MagneticButton
                onClick={() => navigate('how-it-works')}
                className="h-11 px-6 rounded-full bg-[#101828] dark:bg-white text-white dark:text-[#101828] text-sm font-medium transition-opacity hover:opacity-90"
              >
                Explore full workflow
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#101828]/[0.09] dark:divide-white/[0.09] border-t border-b border-[#101828]/[0.09] dark:border-white/[0.09]">
            {journeySteps.map((step) => (
              <div
                key={step.num}
                className="journey-step py-8 sm:py-10 grid grid-cols-12 gap-4 items-start"
              >
                <div className="col-span-2 sm:col-span-2 font-mono text-sm text-[#D6B36A]">
                  {step.num}
                </div>
                <div className="col-span-10 sm:col-span-10 space-y-2">
                  <h3 className="text-xl font-semibold text-[#101828] dark:text-white">
                    {step.title[language]}
                  </h3>
                  <p className="text-[15px] text-[#667085] dark:text-slate-400 leading-relaxed max-w-xl">
                    {step.body[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — RENTIFY AI SPOTLIGHT WITH LAZY THREE.JS ORBITAL STAGE */}
      <section className="relative overflow-hidden bg-[#0B1220] text-white border-y border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D6B36A]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rentify AI Center</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] tracking-tight text-white">
              {t.home.aiTitle}
            </h2>
            <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {t.home.aiSub}
            </p>
            <div className="rounded-xl border border-white/10 bg-[#141C2B] p-4 text-sm text-slate-200 max-w-xl">
              <div className="text-[11px] font-mono text-slate-400 mb-1.5">Example prompt</div>
              “I need a 6K cinema camera, wireless audio, and a daylight studio in Tashkent for two days under 7,500,000 UZS.”
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => navigate('ai')}
                className="h-12 px-7 rounded-full bg-[#477BFF] hover:bg-[#3568EB] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <span>{t.home.aiCta}</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => navigate('map')}
                className="h-12 px-6 rounded-full border border-white/15 hover:border-white/35 text-sm font-medium text-white transition-colors"
              >
                Open Map Explorer
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 h-[320px] sm:h-[420px] relative">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#141C2B]/40 text-xs font-mono text-slate-400">
                  Loading 3D view...
                </div>
              }
            >
              <HeroAmbient3D />
            </Suspense>
          </div>
        </div>
      </section>

      {/* SECTION 6 — PRIVATE EDITION PARALLAX SPLIT */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6B36A]">
              Curated tier
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white">
              {t.home.premiumTitle}
            </h2>
          </div>
          <p className="text-sm text-[#667085] dark:text-slate-400 max-w-md">
            {t.home.premiumSub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {premiumListings.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate('listing', item.id)}
              className="group relative rounded-2xl overflow-hidden text-left min-h-[380px] sm:min-h-[440px] flex flex-col justify-end bg-[#141C2B] border border-[#101828]/[0.08] dark:border-white/[0.08]"
            >
              <div className="absolute inset-0">
                {item.image ? (
                  <ParallaxImage
                    src={item.image}
                    alt={item.title[language]}
                    containerClassName="w-full h-full"
                    intensity={24}
                  />
                ) : (
                  <CategoryVisual alt={item.title[language]} motif={item.motif} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/92 via-[#0B1220]/30 to-transparent" />
              </div>
              <div className="relative z-10 p-7 sm:p-9 space-y-2">
                <div className="text-xs font-mono text-[#D6B36A] tracking-[0.16em] uppercase">
                  {item.city} · {item.district}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-white font-medium">
                  {item.title[language]}
                </h3>
                <p className="text-sm text-white/78 max-w-lg line-clamp-2">
                  {item.description[language]}
                </p>
                <div className="pt-3 inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-[#D6B36A] transition-colors">
                  <span>Inspect residence</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 7 — BUSINESS, TRUST & EXPRESS */}
      <section className="bg-white dark:bg-[#141C2B]/55 border-t border-[#101828]/[0.08] dark:border-white/[0.08]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <RevealBlock className="space-y-4">
            <Building2 className="w-6 h-6 text-[#477BFF]" />
            <h3 className="font-display text-2xl font-medium text-[#101828] dark:text-white">
              {t.home.businessTitle}
            </h3>
            <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">
              {t.home.businessSub}
            </p>
            <button
              type="button"
              onClick={() => navigate('business')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#477BFF] pt-1"
            >
              <span>{t.home.businessCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>

          <RevealBlock delay={0.08} className="space-y-4">
            <ShieldCheck className="w-6 h-6 text-[#D6B36A]" />
            <h3 className="font-display text-2xl font-medium text-[#101828] dark:text-white">
              {t.home.trustTitle}
            </h3>
            <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">
              {t.home.trustSub}
            </p>
            <button
              type="button"
              onClick={() => navigate('help')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#477BFF] pt-1"
            >
              <span>Read protection guidelines</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>

          <RevealBlock delay={0.16} className="space-y-4">
            <Truck className="w-6 h-6 text-[#477BFF]" />
            <h3 className="font-display text-2xl font-medium text-[#101828] dark:text-white">
              {t.home.expressTitle}
            </h3>
            <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">
              {t.home.expressSub}
            </p>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#477BFF] pt-1"
            >
              <span>View Express schedule</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 8 — EDITORIAL GUIDES & NEWSLETTER */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-20">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#101828] dark:text-white mb-10">
            {t.home.guidesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMMUNITY_GUIDES.map((guide, i) => (
              <RevealBlock
                key={guide.id}
                delay={i * 0.06}
                className="pt-6 border-t border-[#101828]/[0.12] dark:border-white/[0.12] flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-xs text-[#667085] dark:text-slate-400">
                  <span>{guide.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#101828] dark:text-white leading-snug">
                  {guide.title[language]}
                </h3>
                <p className="text-sm text-[#667085] dark:text-slate-400 leading-relaxed">
                  {guide.excerpt[language]}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="rounded-3xl bg-[#0B1220] text-white border border-white/[0.08] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-medium">
              {t.home.newsletterTitle}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">{t.home.newsletterSub}</p>
          </div>
          {subscribed ? (
            <div className="inline-flex items-center gap-2 text-sm text-[#D6B36A]">
              <Check className="w-4 h-4" />
              <span>You are subscribed to monthly dispatches.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[420px]"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t.home.newsletterPlaceholder}
                className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#477BFF]"
              />
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                {t.home.newsletterCta}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
