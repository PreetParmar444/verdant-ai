import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AwarenessHero from "@/components/awareness/AwarenessHero";
import CarbonTranslator from "@/components/awareness/CarbonTranslator";
import CarbonTimeline from "@/components/awareness/CarbonTimeline";
import CompareImpact from "@/components/awareness/CompareImpact";
import PlanetSimulator from "@/components/awareness/PlanetSimulator";
import AIStory from "@/components/awareness/AIStory";
import DailyMission from "@/components/awareness/DailyMission";
import AwarenessCTA from "@/components/awareness/AwarenessCTA";

export default function AwarenessPage() {
  return (
    <main className="overflow-hidden bg-[#040816] text-white">
      <Navbar />
      <br />
      <br />
      <br />
      <AwarenessHero />
      <CarbonTranslator />
      <CarbonTimeline />
      <CompareImpact />
      <PlanetSimulator />
      <AIStory />
      <DailyMission />
      <AwarenessCTA />

      <Footer />
    </main>
  );
}