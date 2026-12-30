"use client";

import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { HeroCarousel } from "@/components/ui/hero-carousel";
import { ProjectsShowcase } from "@/components/ui/projects-showcase";
import { AboutSection } from "@/components/ui/about-section";
import { ContactSection } from "@/components/ui/contact-section";
import { ThankYouFooter } from "@/components/ui/thank-you-footer";
import {
  ABOUT_DATA,
  ACHIEVEMENTS_DATA,
  PROJECTS_DATA,
} from "@/data/portfolio";

export default function HomePage() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="top" className="w-full min-h-screen bg-background">
      {/* Section 1: Landing Hero with Vatsal's Portrait & 3D Orbiting Cards */}
      <OrbitHero />

      {/* Section 2: Achievements & Competitions Gallery */}
      <section
        id="achievements"
        aria-label="Achievements Gallery"
        className="relative h-[100svh] min-h-[620px] max-h-[1080px] w-full md:h-screen md:min-h-[680px]"
      >
        <HeroCarousel
          items={ACHIEVEMENTS_DATA}
          defaultIndex={0}
          brand="ACHIEVEMENTS • VATSAL"
          onBack={scrollToTop}
          onMenu={scrollToWork}
        />
      </section>

      {/* Section 3: Project Showcase (Stacking Cards) */}
      <ProjectsShowcase projects={PROJECTS_DATA} />

      {/* Section 4: Detailed About (Interactive Proximity Variable Weight Typography) */}
      <AboutSection
        eyebrow={ABOUT_DATA.eyebrow}
        statement={ABOUT_DATA.statement}
        pillars={ABOUT_DATA.pillars}
      />

      {/* Section 5: Contact */}
      <ContactSection />

      {/* Section 6: Thank You Finale (Interactive WebGL2 Liquid Text + Footer) */}
      <ThankYouFooter />
    </main>
  );
}
