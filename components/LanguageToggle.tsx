"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function LanguageToggle() {
  const { locale, setLocale, dict } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface p-1"
    >
      <button
        type="button"
        aria-pressed={locale === "es"}
        onClick={() => setLocale("es")}
        className={`min-h-[44px] min-w-[44px] rounded-pill px-3 text-sm font-medium transition-colors duration-150 ease-out ${
          locale === "es"
            ? "bg-accent text-accent-contrast"
            : "text-text-secondary hover:text-text"
        }`}
      >
        {dict.languageToggle.es}
      </button>
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={`min-h-[44px] min-w-[44px] rounded-pill px-3 text-sm font-medium transition-colors duration-150 ease-out ${
          locale === "en"
            ? "bg-accent text-accent-contrast"
            : "text-text-secondary hover:text-text"
        }`}
      >
        {dict.languageToggle.en}
      </button>
    </div>
  );
}
