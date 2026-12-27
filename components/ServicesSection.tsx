"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ServicesSection() {
  const { dict } = useLanguage();

  return (
    <section
      id="servicios"
      className="mx-auto max-w-5xl border-t border-border px-4 py-24 sm:px-8"
    >
      <h2 className="font-display text-3xl">{dict.servicesSection.heading}</h2>
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {dict.servicesSection.items.map((item) => (
          <li
            key={item}
            className="rounded-base border border-border bg-surface p-5 text-sm text-text-secondary"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
