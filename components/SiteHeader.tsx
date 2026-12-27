"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

export function SiteHeader() {
  const { dict } = useLanguage();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-bg/90 px-4 backdrop-blur-sm sm:px-8">
      <span className="font-display text-base">{dict.hero.name}</span>
      <LanguageToggle />
    </header>
  );
}
