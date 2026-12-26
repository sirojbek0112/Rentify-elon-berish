import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Grid,
  Home,
  LayoutDashboard,
  MapPin,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useApp } from './AppContext';
import { Language, RoutePath } from '../../types/rentify';
import { CINEMATIC_EASE } from '../motion/MotionPrimitives';

export function SiteHeader({ onOpenDrawer }: { onOpenDrawer: () => void }) {
  const {
    route,
    navigate,
    t,
    theme,
    toggleTheme,
    language,
    setLanguage,
    setSearchOverlayOpen,
    signedInName,
    setAuthModalOpen,
  } = useApp();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { id: RoutePath; label: string }[] = [
    { id: 'explore', label: t.nav.explore },
    { id: 'categories', label: t.nav.categories },
    { id: 'map', label: t.nav.map },
    { id: 'business', label: t.nav.business },
    { id: 'ai', label: t.nav.ai },
  ];

  const cycleLanguage = () => {
    const order: Language[] = ['en', 'ru', 'uz'];
    const next = order[(order.indexOf(language) + 1) % order.length];
    setLanguage(next);
  };

  const isHeroTransparent = route === 'home' && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isHeroTransparent
            ? 'bg-gradient-to-b from-[#0B1220]/75 to-transparent border-b border-transparent'
            : 'bg-[#F7F8FA]/88 dark:bg-[#0B1220]/88 backdrop-blur-xl border-b border-[#101828]/[0.08] dark:border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className={`text-[17px] sm:text-[18px] font-semibold tracking-[0.22em] whitespace-nowrap shrink-0 transition-colors ${
              isHeroTransparent ? 'text-white' : 'text-[#101828] dark:text-white'
            }`}
          >
            RENTIFY
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {navItems.map((item) => {
              const active =
                route === item.id || (item.id === 'categories' && route === 'category');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isHeroTransparent
                      ? active
                        ? 'text-white'
                        : 'text-white/78 hover:text-white'
                      : active
                        ? 'text-[#101828] dark:text-white'
                        : 'text-[#667085] dark:text-slate-400 hover:text-[#101828] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.32, ease: CINEMATIC_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#477BFF]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact controls + 1 primary action */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOverlayOpen(true)}
              aria-label={t.nav.search}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                isHeroTransparent
                  ? 'text-white/85 hover:bg-white/10 hover:text-white'
                  : 'text-[#667085] dark:text-slate-300 hover:bg-[#101828]/5 dark:hover:bg-white/10'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={cycleLanguage}
              title="Switch language (EN / RU / UZ)"
              aria-label={`Current language ${language.toUpperCase()}. Switch language.`}
              className={`h-9 px-2.5 rounded-full text-[11px] font-mono font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                isHeroTransparent
                  ? 'text-white/85 hover:bg-white/10'
                  : 'text-[#667085] dark:text-slate-300 hover:bg-[#101828]/5 dark:hover:bg-white/10'
              }`}
            >
              {language}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                isHeroTransparent
                  ? 'text-white/85 hover:bg-white/10 hover:text-white'
                  : 'text-[#667085] dark:text-slate-300 hover:bg-[#101828]/5 dark:hover:bg-white/10'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => (signedInName ? navigate('dashboard') : setAuthModalOpen(true))}
              aria-label={signedInName ? t.nav.dashboard : t.nav.signIn}
              className={`hidden sm:flex w-9 h-9 rounded-full items-center justify-center transition-colors shrink-0 ${
                isHeroTransparent
                  ? 'text-white/85 hover:bg-white/10 hover:text-white'
                  : 'text-[#667085] dark:text-slate-300 hover:bg-[#101828]/5 dark:hover:bg-white/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => navigate('add-listing')}
              className="hidden lg:inline-flex items-center justify-center h-9 px-4 rounded-full bg-[#477BFF] hover:bg-[#3568EB] text-white text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ml-1"
            >
              {t.nav.addListing}
            </button>

            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open menu"
              className={`lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                isHeroTransparent
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#101828] dark:text-white hover:bg-[#101828]/5 dark:hover:bg-white/10'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb bar (compact 56px height so total sticky stays <= 15% of mobile viewport) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#F7F8FA]/94 dark:bg-[#0B1220]/94 backdrop-blur-xl border-t border-[#101828]/[0.08] dark:border-white/[0.08] grid grid-cols-5"
      >
        {(
          [
            { id: 'home', label: t.nav.home, Icon: Home },
            { id: 'explore', label: t.nav.explore, Icon: Compass },
            { id: 'categories', label: t.nav.categories, Icon: Grid },
            { id: 'map', label: t.nav.map, Icon: MapPin },
            { id: 'ai', label: 'AI', Icon: Sparkles },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = route === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigate(id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                active ? 'text-[#477BFF]' : 'text-[#667085] dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-[60px]">{label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
