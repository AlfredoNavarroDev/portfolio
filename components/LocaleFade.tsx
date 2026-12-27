"use client";

import type { ReactNode } from "react";
import { LOCALE_FADE_MS, useLanguage } from "@/lib/i18n/LanguageContext";

// The actual locale swap is orchestrated by LanguageContext: it flips
// `isTransitioning` on immediately, waits LOCALE_FADE_MS (matching the CSS
// transition below) while this fades to opacity 0, then swaps `dict` and
// flips `isTransitioning` back off so this fades back in. Under
// prefers-reduced-motion, LanguageContext never sets isTransitioning, so
// this stays at opacity 1 and the swap is instant.
export function LocaleFade({ children }: { children: ReactNode }) {
  const { isTransitioning } = useLanguage();

  return (
    <div
      style={{
        opacity: isTransitioning ? 0 : 1,
        transition: `opacity ${LOCALE_FADE_MS}ms ease-out`,
      }}
    >
      {children}
    </div>
  );
}
