"use client";

import React, { createContext, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Locale,
  LOCALE_STORAGE_KEY,
  getLocaleFromPath,
  localizePath as localizeHref,
  switchLocalePath,
} from "./config";
import { te, TranslationDictionary } from "./te";
import { en } from "./en";

interface LanguageContextValue {
  locale: Locale;
  t: TranslationDictionary;
  localizePath: (href: string) => string;
  switchLanguage: (target: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "te",
  t: te,
  localizePath: (href) => href,
  switchLanguage: () => {},
});

const DICTIONARIES: Record<Locale, TranslationDictionary> = { te, en };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = getLocaleFromPath(pathname);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [locale]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      locale,
      t: DICTIONARIES[locale],
      localizePath: (href: string) => localizeHref(href, locale),
      switchLanguage: (target: Locale) => {
        try {
          window.localStorage.setItem(LOCALE_STORAGE_KEY, target);
        } catch {
          // Ignore storage errors
        }
        const targetPath = switchLocalePath(pathname, target);
        router.push(targetPath);
      },
    };
  }, [locale, pathname, router]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
