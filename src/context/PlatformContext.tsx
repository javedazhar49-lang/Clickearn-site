import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, authFetch, logOut, signInWithGoogle } from '../lib/firebase';
import type {
  AdPlacementRecord,
  AuthorRecord,
  CategoryRecord,
  CountryMarket,
  DbUserRecord,
  MarketCode,
  SiteSettingRecord,
} from '../types/clickearn';

export interface ConsentPreferences {
  decided: boolean;
  essential: true;
  analytics: boolean;
  advertising: boolean;
}

export type ThemeMode = 'light' | 'dark';

interface PlatformContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  market: MarketCode;
  setMarket: (code: MarketCode) => void;
  activeCountry: CountryMarket | null;
  countries: CountryMarket[];
  categories: CategoryRecord[];
  authors: AuthorRecord[];
  adPlacements: AdPlacementRecord[];
  settings: SiteSettingRecord[];
  bootstrapLoading: boolean;
  bootstrapError: string | null;
  reloadBootstrap: () => Promise<void>;
  firebaseUser: User | null;
  dbUser: DbUserRecord | null;
  authLoading: boolean;
  signIn: () => Promise<void>;
  signOutUser: () => Promise<void>;
  consent: ConsentPreferences;
  updateConsent: (prefs: Omit<ConsentPreferences, 'decided' | 'essential'>) => void;
  openConsentModal: () => void;
  consentModalOpen: boolean;
  setConsentModalOpen: (open: boolean) => void;
}

const MARKET_STORAGE_KEY = 'clickearn_market_v1';
const CONSENT_STORAGE_KEY = 'clickearn_consent_v1';
const THEME_STORAGE_KEY = 'clickearn_theme_v1';

const DEFAULT_CONSENT: ConsentPreferences = {
  decided: false,
  essential: true,
  analytics: false,
  advertising: false,
};

const PlatformContext = createContext<PlatformContextValue | null>(null);

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const [market, setMarketState] = useState<MarketCode>(() => {
    try {
      const saved = window.localStorage.getItem(MARKET_STORAGE_KEY) as MarketCode | null;
      if (saved && ['US', 'UK', 'CA', 'AU', 'GLOBAL'].includes(saved)) return saved;
    } catch {
      // ignore
    }
    return 'US';
  });

  const [consent, setConsent] = useState<ConsentPreferences>(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
        return {
          decided: Boolean(parsed.decided),
          essential: true,
          analytics: Boolean(parsed.analytics),
          advertising: Boolean(parsed.advertising),
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_CONSENT;
  });

  const [consentModalOpen, setConsentModalOpen] = useState(false);
  const [countries, setCountries] = useState<CountryMarket[]>([]);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [authors, setAuthors] = useState<AuthorRecord[]>([]);
  const [adPlacements, setAdPlacements] = useState<AdPlacementRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettingRecord[]>([]);
  const [bootstrapLoading, setBootstrapLoading] = useState(true);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [dbUser, setDbUser] = useState<DbUserRecord | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const setMarket = useCallback((code: MarketCode) => {
    setMarketState(code);
    try {
      window.localStorage.setItem(MARKET_STORAGE_KEY, code);
    } catch {
      // ignore
    }
  }, []);

  const updateConsent = useCallback(
    (prefs: Omit<ConsentPreferences, 'decided' | 'essential'>) => {
      const next: ConsentPreferences = {
        decided: true,
        essential: true,
        analytics: prefs.analytics,
        advertising: prefs.advertising,
      };
      setConsent(next);
      setConsentModalOpen(false);
      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    },
    [],
  );

  const reloadBootstrap = useCallback(async () => {
    setBootstrapLoading(true);
    setBootstrapError(null);
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) throw new Error('Unable to fetch platform configuration.');
      const data = await res.json();
      setCountries(data.countries ?? []);
      setCategories(data.categories ?? []);
      setAuthors(data.authors ?? []);
      setAdPlacements(data.adPlacements ?? []);
      setSettings(data.settings ?? []);
    } catch (err) {
      setBootstrapError(err instanceof Error ? err.message : 'Failed to load platform data.');
    } finally {
      setBootstrapLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadBootstrap();
  }, [reloadBootstrap]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setDbUser(null);
        setAuthLoading(false);
        return;
      }
      try {
        const res = await authFetch('/api/me');
        if (res.ok) {
          const data = await res.json();
          setDbUser(data.user ?? null);
        } else {
          setDbUser(null);
        }
      } catch {
        setDbUser(null);
      } finally {
        setAuthLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const signIn = useCallback(async () => {
    await signInWithGoogle();
  }, []);

  const signOutUser = useCallback(async () => {
    await logOut();
    setDbUser(null);
  }, []);

  const activeCountry = useMemo(
    () => countries.find((c) => c.code === market) ?? countries[0] ?? null,
    [countries, market],
  );

  return (
    <PlatformContext.Provider
      value={{
        market,
        setMarket,
        activeCountry,
        countries,
        categories,
        authors,
        adPlacements,
        settings,
        bootstrapLoading,
        bootstrapError,
        reloadBootstrap,
        firebaseUser,
        dbUser,
        authLoading,
        signIn,
        signOutUser,
        consent,
        updateConsent,
        openConsentModal: () => setConsentModalOpen(true),
        consentModalOpen,
        setConsentModalOpen,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
