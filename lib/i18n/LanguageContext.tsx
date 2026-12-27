"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { dictionaries } from "./dictionary";
import type { Dictionary, Locale } from "./types";

// Must match the opacity transition duration in LocaleFade.tsx so the
// content swap lands exactly when the fade-out finishes.
export const LOCALE_FADE_MS = 150;

interface LanguageContextValue {
  locale: Locale;
  dict: Dictionary;
  /** true while the fade-out is playing and content is about to swap */
  isTransitioning: boolean;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Tracks the most recently requested locale so rapid toggling during a
  // pending transition resolves to the user's last choice, not a stale one.
  const requestedLocaleRef = useRef<Locale>("es");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const setLocale = (next: Locale) => {
    if (next === requestedLocaleRef.current) return;
    requestedLocaleRef.current = next;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (prefersReducedMotion) {
      setIsTransitioning(false);
      setLocaleState(next);
      return;
    }

    setIsTransitioning(true);
    timeoutRef.current = setTimeout(() => {
      setLocaleState(next);
      setIsTransitioning(false);
      timeoutRef.current = null;
    }, LOCALE_FADE_MS);
  };

  const value: LanguageContextValue = {
    locale,
    dict: dictionaries[locale],
    isTransitioning,
    setLocale,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
