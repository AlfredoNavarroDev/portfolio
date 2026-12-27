import { SiteHeader } from "@/components/SiteHeader";
import { LocaleFade } from "@/components/LocaleFade";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <LocaleFade>
        <main>
          <Hero />
          <ProjectsSection />
          <ServicesSection />
        </main>
      </LocaleFade>
    </>
  );
}
