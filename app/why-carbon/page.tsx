import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import WhyHero from "@/components/why-carbon/WhyHero";
import InvisibleCarbon from "@/components/why-carbon/InvisibleCarbon";
import DailyChoices from "@/components/why-carbon/DailyChoices";
import EarthStory from "@/components/why-carbon/EarthStory";
import CarbonComparison from "@/components/why-carbon/CarbonComparison";
import BetterFuture from "@/components/why-carbon/BetterFuture";
import WhyCTA from "@/components/why-carbon/WhyCTA";

export default function WhyCarbonPage() {
  return (
    <main className="overflow-hidden bg-[#040816] text-white">

      <Navbar />

      <WhyHero />

      <InvisibleCarbon />

      <DailyChoices />

      <EarthStory />

      <CarbonComparison />

      <BetterFuture />

      <WhyCTA />

      <Footer />

    </main>
  );
}