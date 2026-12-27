import { SiteHeader } from "@/components/SiteHeader";
import { LocaleFade } from "@/components/LocaleFade";
import { Hero } from "@/components/Hero";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <LocaleFade>
        <main>
          <Hero />
        </main>
      </LocaleFade>
    </>
  );
}
