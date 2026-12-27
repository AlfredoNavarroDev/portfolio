"use client";

import { EnvelopeSimple, WhatsappLogo, LinkedinLogo } from "@phosphor-icons/react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ContactSection() {
  const { dict } = useLanguage();

  return (
    <section
      id="contacto"
      className="mx-auto max-w-5xl border-t border-border px-4 py-24 sm:px-8"
    >
      <h2 className="font-display text-3xl">{dict.contactSection.heading}</h2>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="mailto:alfredont1088@gmail.com"
          className="group flex min-h-[44px] items-center gap-2 rounded-base border border-border px-4 text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <EnvelopeSimple
            size={20}
            weight="light"
            className="opacity-80 transition-opacity duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
          />
          {dict.contactSection.emailLabel}
        </a>
        <a
          href="https://wa.me/51943391168"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] items-center gap-2 rounded-base border border-border px-4 text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <WhatsappLogo
            size={20}
            weight="light"
            className="opacity-80 transition-opacity duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
          />
          {dict.contactSection.whatsappLabel}
        </a>
        <a
          href="https://www.linkedin.com/in/alfredo-navarro-tejeda/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] items-center gap-2 rounded-base border border-border px-4 text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
        >
          <LinkedinLogo
            size={20}
            weight="light"
            className="opacity-80 transition-opacity duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
          />
          {dict.contactSection.linkedinLabel}
        </a>
      </div>
    </section>
  );
}
