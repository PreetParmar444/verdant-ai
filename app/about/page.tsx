import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import AboutHero from "@/components/about/AboutHero";
import StorySection from "@/components/about/StorySection";
import ImpactTimeline from "@/components/about/ImpactTimeline";
import MissionSection from "@/components/about/MissionSection";
import ValuesSection from "@/components/about/ValuesSection";
import StatsSection from "@/components/about/StatsSection";
import AboutCTA from "@/components/about/AboutCTA";

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#040816] text-white">

      <Navbar />

      <AboutHero />

      <StorySection />

      <ImpactTimeline />

      <MissionSection />

      <ValuesSection />

      <StatsSection />

      <AboutCTA />

      <Footer />

    </main>
  );
}