"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ProjectCard } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const { dict } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".project-card", { opacity: 0, y: 10 });
        ScrollTrigger.batch(".project-card", {
          start: "top 85%",
          once: true,
          onEnter: (elements) =>
            gsap.to(elements, {
              opacity: 1,
              y: 0,
              stagger: 0.04,
              duration: 0.3,
              ease: "power2.out",
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="proyectos"
      className="mx-auto max-w-5xl px-4 py-24 sm:px-8"
    >
      <h2 className="font-display text-3xl">{dict.projectsSection.heading}</h2>
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {dict.projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            labels={dict.projectsSection}
          />
        ))}
      </div>
    </section>
  );
}
