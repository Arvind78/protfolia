import React from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { SnapshotSection } from "@/components/about/SnapshotSection";
import { AboutSection } from "@/components/about/AboutSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { EducationSection } from "@/components/education/EducationSection";
import { OpenSourceSection } from "@/components/education/OpenSourceSection";
import { ContactSection } from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <SnapshotSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <OpenSourceSection />
      <ContactSection />
    </main>
  );
}
