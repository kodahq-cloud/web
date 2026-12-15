"use client";

import { createContext, useContext, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  Locale,
  TRANSLATIONS,
} from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (typeof TRANSLATIONS)[Locale];
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: TRANSLATIONS[DEFAULT_LOCALE],
});

export function toLocalizedPath(pathname: string, targetLocale: Locale): string {
  const clean = pathname || "/";
  const isIdPath = clean === "/id" || clean.startsWith("/id/");
  if (targetLocale === "id") {
    if (isIdPath) return clean;
    return clean === "/" ? "/id" : `/id${clean}`;
  }
  if (!isIdPath) return clean;
  const stripped = clean.replace(/^\/id/, "");
  return stripped || "/";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const locale: Locale = pathname === "/id" || pathname.startsWith("/id/") ? "id" : "en";

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    if (next === locale) return;
    router.push(toLocalizedPath(pathname, next));
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
