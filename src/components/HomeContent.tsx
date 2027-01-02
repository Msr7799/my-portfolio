"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useReducedMotionPreference } from "@/hooks/usePerformance";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import AdSenseUnit from "@/components/AdSenseUnit";
import Footer from "@/components/Footer";
const Preloader = dynamic(() => import("@/components/Preloader"), { ssr: false });

export default function HomeContent({children}: {children: React.ReactNode}) {
  const [loading, setLoading] = useState(true);
  const reducedMotion = useReducedMotionPreference();

  const finishIntro = useCallback(() => setLoading(false), []);

  return (
    <>
      {loading && !reducedMotion && <Preloader onComplete={finishIntro} />}
      <div>
        <Header />
        <main className="relative">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          {children}
          <ProjectsSection />
          <AdSenseUnit />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
