import { useApp } from './AppContext';
import { CATEGORIES } from '../../data/categories';
import { RoutePath } from '../../types/rentify';

export function SiteFooter() {
  const { navigate, language, t } = useApp();

  const platformLinks: { label: string; route: RoutePath }[] = [
    { label: t.nav.explore, route: 'explore' },
    { label: t.nav.categories, route: 'categories' },
    { label: t.nav.map, route: 'map' },
    { label: t.nav.ai, route: 'ai' },
    { label: t.nav.howItWorks, route: 'how-it-works' },
  ];

  const businessLinks: { label: string; route: RoutePath }[] = [
    { label: t.nav.business, route: 'business' },
    { label: t.nav.pricing, route: 'pricing' },
    { label: t.nav.addListing, route: 'add-listing' },
    { label: t.nav.dashboard, route: 'dashboard' },
    { label: t.nav.help, route: 'help' },
  ];

  return (
    <footer className="bg-white dark:bg-[#0B1220] border-t border-[#101828]/[0.08] dark:border-white/[0.08] pb-20 md:pb-12">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#101828]/[0.08] dark:border-white/[0.08]">
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-xl font-semibold tracking-[0.22em] text-[#101828] dark:text-white"
            >
              RENTIFY
            </button>
            <p className="text-sm text-[#667085] dark:text-slate-400 max-w-sm leading-relaxed">
              Everything has a rental possibility. Unified digital infrastructure for discovering, booking, managing, and exchanging assets across Uzbekistan.
            </p>
            <div className="text-xs text-[#667085] dark:text-slate-500">
              Tashkent · Samarkand · Bukhara · Chimgan · Fergana
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#101828] dark:text-white">
              Platform
            </h4>
            <ul className="space-y-2.5">
              {platformLinks.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => navigate(link.route)}
                    className="text-sm text-[#667085] dark:text-slate-400 hover:text-[#477BFF] dark:hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#101828] dark:text-white">
              Business
            </h4>
            <ul className="space-y-2.5">
              {businessLinks.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => navigate(link.route)}
                    className="text-sm text-[#667085] dark:text-slate-400 hover:text-[#477BFF] dark:hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#101828] dark:text-white">
              Verticals
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => navigate('category', cat.slug)}
                  className="text-left text-sm text-[#667085] dark:text-slate-400 hover:text-[#477BFF] dark:hover:text-white transition-colors truncate"
                >
                  {cat.shortName[language]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#667085] dark:text-slate-500">
          <div>© 2026 RENTIFY. All rights reserved. Currency: UZS.</div>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => navigate('help')} className="hover:text-[#477BFF]">
              Trust & Safety
            </button>
            <button type="button" onClick={() => navigate('how-it-works')} className="hover:text-[#477BFF]">
              Rental Terms
            </button>
            <span className="text-[#D6B36A]">Sandbox Environment</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
