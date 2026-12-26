import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AppProvider, useApp } from './components/layout/AppContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { GlobalOverlays } from './components/layout/Overlays';
import { CINEMATIC_EASE, IntroCurtain } from './components/motion/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { CategoriesPage, CategoryDetailPage } from './pages/CategoriesPage';
import { ListingDetailPage } from './pages/ListingDetailPage';
import { MapExplorerPage } from './pages/MapExplorerPage';
import { AICenterPage } from './pages/AICenterPage';
import { AddListingPage } from './pages/AddListingPage';
import { DashboardPage } from './pages/DashboardPage';
import {
  BusinessPage,
  HelpCenterPage,
  HowItWorksPage,
  PricingPage,
} from './pages/BusinessPricingPage';

function AppShell() {
  const { route, routeParam } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('rentify-intro-seen');
    } catch {
      return false;
    }
  });

  const handleIntroDone = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem('rentify-intro-seen', '1');
    } catch {}
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'explore':
        return <ExplorePage />;
      case 'categories':
        return <CategoriesPage />;
      case 'category':
        return <CategoryDetailPage slug={routeParam} />;
      case 'listing':
        return <ListingDetailPage listingId={routeParam} />;
      case 'map':
        return <MapExplorerPage />;
      case 'ai':
        return <AICenterPage />;
      case 'add-listing':
        return <AddListingPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'business':
        return <BusinessPage />;
      case 'pricing':
        return <PricingPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'help':
        return <HelpCenterPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] dark:bg-[#0B1220] text-[#101828] dark:text-[#F2F4F7] transition-colors duration-300">
      <AnimatePresence>{showIntro && <IntroCurtain onDone={handleIntroDone} />}</AnimatePresence>

      <SiteHeader onOpenDrawer={() => setDrawerOpen(true)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${route}-${routeParam}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter />
      <GlobalOverlays drawerOpen={drawerOpen} onCloseDrawer={() => setDrawerOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <AppShell />
      </AppProvider>
    </MotionConfig>
  );
}
