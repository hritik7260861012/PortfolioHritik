"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  dictionaries,
  getDictionary,
  interpolate,
  isLocale,
  localeMeta,
  translate,
  translateList,
  type Dictionary,
  type Locale,
  type TranslationArrayKey,
  type TranslationKey,
  type TranslationVars,
} from "./config";
import { useMounted } from "@/lib/use-mounted";

const LOCALE_STORAGE_KEY = "hritik.locale";
const URL_PARAM = "lang";

type LanguageContextValue = {
  locale: Locale;
  dictionary: Dictionary;
  meta: (typeof localeMeta)[Locale];
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, vars?: TranslationVars) => string;
  tList: (key: TranslationArrayKey) => string[];
  number: (value: number) => string;
  dateTime: (value: string | number | Date) => string;
  mounted: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return defaultLocale;
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get(URL_PARAM);
    if (isLocale(fromUrl)) return fromUrl;

    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    // Private browsing or blocked storage — fall back to the default.
  }
  return defaultLocale;
}

/* -------------------------------------------------------------------------- */
/*  A tiny external store so the persisted locale survives hydration without   */
/*  synchronously setting React state inside an effect.                        */
/* -------------------------------------------------------------------------- */

let cachedLocale: Locale | null = null;
const localeListeners = new Set<() => void>();

function getClientLocaleSnapshot(): Locale {
  if (cachedLocale === null) cachedLocale = readStoredLocale();
  return cachedLocale;
}

function getServerLocaleSnapshot(): Locale {
  return defaultLocale;
}

function subscribeToLocale(listener: () => void): () => void {
  localeListeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      cachedLocale = null;
      listener();
    }
  };

  window.addEventListener("storage", onStorage);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function setClientLocale(next: Locale) {
  cachedLocale = next;
  for (const listener of localeListeners) listener();
}

function updateMetaTag(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.setAttribute(attribute, value);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const mounted = useMounted();
  const storedLocale = useSyncExternalStore(
    subscribeToLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const locale = mounted ? storedLocale : defaultLocale;

  useEffect(() => {
    if (!mounted) return;

    const dictionary = getDictionary(locale);
    const meta = localeMeta[locale];

    document.documentElement.lang = meta.htmlLang;
    document.documentElement.setAttribute("data-locale", locale);

    if (locale !== defaultLocale) {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      } catch {
        // Ignore storage failures; the website still works for this session.
      }
    }

    document.title = dictionary.meta.title;
    updateMetaTag('meta[name="description"]', "content", dictionary.meta.description);
    updateMetaTag('meta[property="og:title"]', "content", dictionary.meta.title);
    updateMetaTag(
      'meta[property="og:description"]',
      "content",
      dictionary.meta.description,
    );
    updateMetaTag('meta[property="og:locale"]', "content", dictionary.meta.locale);
    updateMetaTag(
      'meta[property="og:locale:alternate"]',
      "content",
      locale === "hi" ? "en_IN" : "hi_IN",
    );
    updateMetaTag('meta[name="twitter:title"]', "content", dictionary.meta.title);
    updateMetaTag(
      'meta[name="twitter:description"]',
      "content",
      dictionary.meta.description,
    );
  }, [locale, mounted]);

  const setLocale = useCallback((next: Locale) => {
    if (!isLocale(next)) return;
    const scrollPosition = window.scrollY;

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures; the website still works for this session.
    }

    setClientLocale(next);

    try {
      const url = new URL(window.location.href);
      if (next === defaultLocale) {
        url.searchParams.delete(URL_PARAM);
      } else {
        url.searchParams.set(URL_PARAM, next);
      }
      window.history.replaceState({}, "", url);
    } catch {
      // Ignore URL update failures (sandboxed iframes, etc.).
    }

    // Font metrics can change between Latin and Devanagari; keep the reader in place.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - scrollPosition) > 2) {
          window.scrollTo(0, scrollPosition);
        }
      });
    });
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const dictionary = getDictionary(locale);
    const meta = localeMeta[locale];
    const numberFormatter = new Intl.NumberFormat(meta.dateLocale);
    const dateFormatter = new Intl.DateTimeFormat(meta.dateLocale, {
      dateStyle: "medium",
    });

    return {
      locale,
      dictionary,
      meta,
      setLocale,
      mounted,
      t: (key, vars) => translate(dictionary, key, vars),
      tList: (key) => translateList(dictionary, key),
      number: (input) => numberFormatter.format(input),
      dateTime: (input) =>
        dateFormatter.format(input instanceof Date ? input : new Date(input)),
    };
  }, [locale, mounted, setLocale]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>.");
  }
  return context;
}

/** Helper for non-React modules that already know the active dictionary. */
export { dictionaries, interpolate };
