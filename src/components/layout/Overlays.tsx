import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  User,
  X,
} from 'lucide-react';
import { useApp } from './AppContext';
import { CATEGORIES } from '../../data/categories';
import { formatUZS } from '../../i18n/translations';
import { CINEMATIC_EASE } from '../motion/MotionPrimitives';
import { RoutePath } from '../../types/rentify';

export function GlobalOverlays({
  drawerOpen,
  onCloseDrawer,
}: {
  drawerOpen: boolean;
  onCloseDrawer: () => void;
}) {
  const {
    searchOverlayOpen,
    setSearchOverlayOpen,
    listings,
    language,
    navigate,
    setSearchFilters,
    t,
    authModalOpen,
    setAuthModalOpen,
    signedInName,
    signIn,
    signOut,
    toast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [nameInput, setNameInput] = useState(signedInName || 'Sirojbek K.');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return listings.slice(0, 5);
    return listings
      .filter((l) => {
        const hay = `${l.title.en} ${l.title.ru} ${l.title.uz} ${l.city} ${l.district} ${l.category} ${l.subcategory}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [query, listings]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFilters({ query });
    navigate('explore');
  };

  const drawerLinks: { id: RoutePath; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'explore', label: t.nav.explore },
    { id: 'categories', label: t.nav.categories },
    { id: 'map', label: t.nav.map },
    { id: 'ai', label: t.nav.ai },
    { id: 'how-it-works', label: t.nav.howItWorks },
    { id: 'business', label: t.nav.business },
    { id: 'pricing', label: t.nav.pricing },
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'add-listing', label: t.nav.addListing },
    { id: 'help', label: t.nav.help },
  ];

  return (
    <>
      {/* Global Search Overlay */}
      <AnimatePresence>
        {searchOverlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSearchOverlayOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B1220]/70 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] shadow-2xl overflow-hidden"
            >
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-3 px-5 py-4 border-b border-[#101828]/[0.08] dark:border-white/[0.08]"
              >
                <Search className="w-5 h-5 text-[#477BFF] shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="flex-1 bg-transparent text-[15px] text-[#101828] dark:text-white placeholder:text-[#667085] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOverlayOpen(false)}
                  aria-label="Close search"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:bg-[#101828]/5 dark:hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              <div className="p-4 max-h-[60vh] overflow-y-auto space-y-5">
                <div>
                  <div className="px-2 pb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#667085]">
                    {query ? 'Matching assets' : 'Popular categories'}
                  </div>
                  {!query && (
                    <div className="flex flex-wrap gap-2 px-2 mb-4">
                      {CATEGORIES.slice(0, 6).map((cat) => (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => navigate('category', cat.slug)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F7F8FA] dark:bg-[#192438] text-[#101828] dark:text-slate-200 hover:bg-[#477BFF] hover:text-white transition-colors"
                        >
                          {cat.shortName[language]}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="divide-y divide-[#101828]/[0.06] dark:divide-white/[0.06]">
                    {results.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate('listing', item.id)}
                        className="w-full px-2 py-3 flex items-center justify-between gap-4 text-left hover:bg-[#F7F8FA] dark:hover:bg-white/[0.04] rounded-lg transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#101828] dark:text-white truncate">
                            {item.title[language]}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#667085] mt-0.5">
                            <MapPin className="w-3 h-3" />
                            <span>{item.city}</span>
                            <span>·</span>
                            <span className="capitalize">{item.category}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-xs text-[#101828] dark:text-slate-200 tabular-nums">
                            {formatUZS(item.pricePerDay)}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#667085]" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile / Full Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseDrawer}
            className="fixed inset-0 z-50 bg-[#0B1220]/70 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs h-full bg-white dark:bg-[#0B1220] border-l border-[#101828]/[0.08] dark:border-white/[0.08] p-6 flex flex-col overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
                <span className="text-base font-semibold tracking-[0.22em] text-[#101828] dark:text-white">
                  RENTIFY
                </span>
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#101828]/5 dark:hover:bg-white/10"
                >
                  <X className="w-4 h-4 text-[#101828] dark:text-white" />
                </button>
              </div>
              <div className="py-5 space-y-1 flex-1">
                {drawerLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      navigate(link.id);
                      onCloseDrawer();
                    }}
                    className="w-full py-2.5 px-2 text-left text-[15px] font-medium text-[#101828] dark:text-slate-200 hover:text-[#477BFF] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                  </button>
                ))}
              </div>
              <div className="pt-4 border-t border-[#101828]/[0.08] dark:border-white/[0.08]">
                {signedInName ? (
                  <div className="space-y-3">
                    <div className="text-xs text-[#667085]">Demo session: {signedInName}</div>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        onCloseDrawer();
                      }}
                      className="w-full h-10 rounded-lg border border-[#101828]/15 dark:border-white/15 text-sm font-medium text-[#101828] dark:text-white"
                    >
                      Sign out
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onCloseDrawer();
                      setAuthModalOpen(true);
                    }}
                    className="w-full h-10 rounded-lg bg-[#477BFF] text-white text-sm font-medium"
                  >
                    {t.nav.signIn}
                  </button>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Demo Session Sign-in Modal */}
      <AnimatePresence>
        {authModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAuthModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B1220]/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.26, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white dark:bg-[#141C2B] border border-[#101828]/[0.1] dark:border-white/[0.1] p-7 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-2xl text-[#101828] dark:text-white">
                    Workspace session
                  </h3>
                  <p className="text-xs text-[#667085] dark:text-slate-400 mt-1">
                    Demo sandbox sign-in for switching between renter and owner capabilities.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#667085] hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  signIn(nameInput);
                }}
                className="space-y-4"
              >
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#667085] dark:text-slate-300">
                    Display name
                  </span>
                  <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl bg-[#F7F8FA] dark:bg-[#0B1220] border border-[#101828]/10 dark:border-white/10">
                    <User className="w-4 h-4 text-[#667085]" />
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      required
                      className="flex-1 bg-transparent text-sm text-[#101828] dark:text-white focus:outline-none"
                    />
                  </div>
                </label>
                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-[#477BFF] hover:bg-[#3568EB] text-white text-sm font-medium transition-colors"
                >
                  Continue to Rentify
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
            className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-full bg-[#101828] dark:bg-white text-white dark:text-[#101828] text-xs font-medium shadow-xl flex items-center gap-2 whitespace-nowrap"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#477BFF]" />
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
