"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";

const HandStageCanvas = dynamic(
  () =>
    import("@/components/hands/HandStageCanvas").then(
      (mod) => mod.HandStageCanvas
    ),
  { ssr: false }
);

export function PortfolioExperience() {
  return (
    <div className="relative min-h-screen bg-[#0b0c0e]">
      <Navbar />
      <HandStageCanvas />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  );
}
