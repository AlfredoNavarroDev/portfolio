import { SiteHeader } from "@/components/SiteHeader";
import { LocaleFade } from "@/components/LocaleFade";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <LocaleFade>
        <main>
          <Hero />
          <ProjectsSection />
          <ServicesSection />
          <ContactSection />
        </main>
      </LocaleFade>
    </>
  );
}
