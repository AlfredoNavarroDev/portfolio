"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Hero() {
  const { dict } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      document.documentElement.classList.remove("js-hero-pending");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.3 } });
        tl.from(".hero-name", { opacity: 0, y: 16 })
          .from(".hero-subtitle", { opacity: 0, y: 16 }, "-=0.15")
          .from(".hero-cta", { opacity: 0, y: 16 }, "-=0.15");
      });
      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-5xl flex-col justify-center gap-6 px-4 pt-12 sm:px-8"
    >
      <h1 className="hero-name font-display text-4xl leading-tight tracking-tight sm:text-6xl">
        {dict.hero.name}
      </h1>
      <p className="hero-subtitle max-w-[65ch] text-lg text-text-secondary sm:text-xl">
        {dict.hero.subtitle}
      </p>
      <a
        href="#proyectos"
        className="hero-cta inline-flex w-fit min-h-[44px] items-center rounded-base bg-accent px-6 text-accent-contrast transition-transform duration-150 ease-out active:scale-[0.97]"
      >
        {dict.hero.ctaProjects}
      </a>
    </section>
  );
}
