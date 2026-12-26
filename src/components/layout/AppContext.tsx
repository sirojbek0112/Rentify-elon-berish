import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BookingRecord,
  BookingStatus,
  CategorySlug,
  DeliveryOrder,
  ExchangeProposal,
  Language,
  Listing,
  MessageThread,
  RoutePath,
  SavedSearch,
  ThemeMode,
} from '../../types/rentify';
import { INITIAL_LISTINGS } from '../../data/listings';
import {
  INITIAL_BOOKINGS,
  INITIAL_DELIVERIES,
  INITIAL_EXCHANGES,
  INITIAL_SAVED_SEARCHES,
  INITIAL_THREADS,
} from '../../data/initialState';
import { TRANSLATIONS } from '../../i18n/translations';

interface SearchFilters {
  query: string;
  city: string;
  category: CategorySlug | 'all';
}

interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'error';
}

interface AppContextValue {
  route: RoutePath;
  routeParam: string;
  navigate: (path: RoutePath, param?: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof TRANSLATIONS)['en'];
  theme: ThemeMode;
  toggleTheme: () => void;
  listings: Listing[];
  addListing: (listing: Listing) => void;
  bookings: BookingRecord[];
  createBooking: (payload: Omit<BookingRecord, 'id' | 'createdAt' | 'status' | 'isSandbox'>) => Promise<{ ok: boolean; error?: string; booking?: BookingRecord }>;
  updateBookingStatus: (id: string, status: BookingStatus) => Promise<void>;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  savedSearches: SavedSearch[];
  addSavedSearch: (item: Omit<SavedSearch, 'id' | 'createdAt'>) => void;
  removeSavedSearch: (id: string) => void;
  threads: MessageThread[];
  sendMessage: (threadId: string, text: string) => void;
  exchanges: ExchangeProposal[];
  addExchange: (item: Omit<ExchangeProposal, 'id' | 'status'>) => void;
  deliveries: DeliveryOrder[];
  userRole: 'renter' | 'owner';
  setUserRole: (role: 'renter' | 'owner') => void;
  signedInName: string | null;
  signIn: (name: string) => void;
  signOut: () => void;
  searchFilters: SearchFilters;
  setSearchFilters: (f: Partial<SearchFilters>) => void;
  searchOverlayOpen: boolean;
  setSearchOverlayOpen: (open: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RoutePath>('home');
  const [routeParam, setRouteParam] = useState<string>('');
  const [language, setLanguageState] = useState<Language>(() =>
    loadJson<Language>('rentify-lang', 'en'),
  );
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem('rentify-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [listings, setListings] = useState<Listing[]>(() => {
    const custom = loadJson<Listing[]>('rentify-custom-listings', []);
    return [...custom, ...INITIAL_LISTINGS];
  });
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadJson<BookingRecord[]>('rentify-bookings', INITIAL_BOOKINGS),
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadJson<string[]>('rentify-favorites', ['lst-penthouse-01', 'lst-tech-01']),
  );
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>(() =>
    loadJson<SavedSearch[]>('rentify-saved-searches', INITIAL_SAVED_SEARCHES),
  );
  const [threads, setThreads] = useState<MessageThread[]>(() =>
    loadJson<MessageThread[]>('rentify-threads', INITIAL_THREADS),
  );
  const [exchanges, setExchanges] = useState<ExchangeProposal[]>(() =>
    loadJson<ExchangeProposal[]>('rentify-exchanges', INITIAL_EXCHANGES),
  );
  const [deliveries] = useState<DeliveryOrder[]>(INITIAL_DELIVERIES);
  const [userRole, setUserRole] = useState<'renter' | 'owner'>('renter');
  const [signedInName, setSignedInName] = useState<string | null>(() =>
    loadJson<string | null>('rentify-user', 'Sirojbek K.'),
  );
  const [searchFilters, setSearchFiltersState] = useState<SearchFilters>({
    query: '',
    city: 'All Uzbekistan',
    category: 'all',
  });
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('rentify-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-lang', JSON.stringify(language));
    } catch {}
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-bookings', JSON.stringify(bookings));
    } catch {}
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-saved-searches', JSON.stringify(savedSearches));
    } catch {}
  }, [savedSearches]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-threads', JSON.stringify(threads));
    } catch {}
  }, [threads]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-exchanges', JSON.stringify(exchanges));
    } catch {}
  }, [exchanges]);

  useEffect(() => {
    try {
      localStorage.setItem('rentify-user', JSON.stringify(signedInName));
    } catch {}
  }, [signedInName]);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3400);
  }, []);

  const navigate = useCallback((path: RoutePath, param = '') => {
    setRoute(path);
    setRouteParam(param);
    setSearchOverlayOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const addListing = useCallback(
    (listing: Listing) => {
      setListings((prev) => [listing, ...prev]);
      const custom = loadJson<Listing[]>('rentify-custom-listings', []);
      try {
        localStorage.setItem('rentify-custom-listings', JSON.stringify([listing, ...custom]));
      } catch {}
      showToast('Listing published to your local catalog.', 'success');
    },
    [showToast],
  );

  const createBooking = useCallback(
    async (payload: Omit<BookingRecord, 'id' | 'createdAt' | 'status' | 'isSandbox'>) => {
      try {
        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Unable to create reservation.' };
        }
        const record: BookingRecord = {
          ...payload,
          id: data.booking.id,
          createdAt: data.booking.createdAt,
          status: 'pending',
          isSandbox: true,
        };
        setBookings((prev) => [record, ...prev]);
        showToast(`Sandbox request ${record.id} submitted.`, 'success');
        return { ok: true, booking: record };
      } catch {
        const record: BookingRecord = {
          ...payload,
          id: `RF-2026-${Math.floor(1100 + Math.random() * 8800)}`,
          createdAt: new Date().toISOString().slice(0, 10),
          status: 'pending',
          isSandbox: true,
        };
        setBookings((prev) => [record, ...prev]);
        showToast(`Saved locally in sandbox mode (${record.id}).`, 'info');
        return { ok: true, booking: record };
      }
    },
    [showToast],
  );

  const updateBookingStatus = useCallback(
    async (id: string, status: BookingStatus) => {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
      try {
        await fetch(`/api/bookings/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status }),
        });
      } catch {
        // Keep local sandbox state updated
      }
      showToast(`Booking ${id} marked ${status}.`, 'info');
    },
    [showToast],
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? 'Removed from saved assets.' : 'Saved to favorites.', 'info');
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast],
  );

  const addSavedSearch = useCallback(
    (item: Omit<SavedSearch, 'id' | 'createdAt'>) => {
      const next: SavedSearch = {
        ...item,
        id: `ss-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setSavedSearches((prev) => [next, ...prev]);
      showToast('Search saved to your dashboard.', 'success');
    },
    [showToast],
  );

  const removeSavedSearch = useCallback((id: string) => {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const sendMessage = useCallback((threadId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setThreads((prev) =>
      prev.map((thr) =>
        thr.id === threadId
          ? {
              ...thr,
              unreadCount: 0,
              messages: [...thr.messages, { id: `m-${Date.now()}`, sender: 'me', text: clean, timestamp: ts }],
            }
          : thr,
      ),
    );
  }, []);

  const addExchange = useCallback(
    (item: Omit<ExchangeProposal, 'id' | 'status'>) => {
      const next: ExchangeProposal = {
        ...item,
        id: `EX-${Math.floor(410 + Math.random() * 500)}`,
        status: 'Proposed',
      };
      setExchanges((prev) => [next, ...prev]);
      showToast('Exchange proposal posted.', 'success');
    },
    [showToast],
  );

  const setSearchFilters = useCallback((f: Partial<SearchFilters>) => {
    setSearchFiltersState((prev) => ({ ...prev, ...f }));
  }, []);

  const signIn = useCallback(
    (name: string) => {
      setSignedInName(name.trim() || 'Guest Member');
      setAuthModalOpen(false);
      showToast(`Signed into demo session as ${name.trim() || 'Guest Member'}.`, 'success');
    },
    [showToast],
  );

  const signOut = useCallback(() => {
    setSignedInName(null);
    showToast('Signed out of demo session.', 'info');
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        route,
        routeParam,
        navigate,
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        theme,
        toggleTheme,
        listings,
        addListing,
        bookings,
        createBooking,
        updateBookingStatus,
        favorites,
        toggleFavorite,
        savedSearches,
        addSavedSearch,
        removeSavedSearch,
        threads,
        sendMessage,
        exchanges,
        addExchange,
        deliveries,
        userRole,
        setUserRole,
        signedInName,
        signIn,
        signOut,
        searchFilters,
        setSearchFilters,
        searchOverlayOpen,
        setSearchOverlayOpen,
        authModalOpen,
        setAuthModalOpen,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
