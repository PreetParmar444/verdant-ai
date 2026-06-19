import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import StoryVideo from "@/components/home/StoryVideo";
import Mission from "@/components/home/Mission";
import AwarenessExperience from "@/components/home/AwarenessExperience";
import LivingEcosystem from "@/components/home/LivingEcosystem";
import AICoach from "@/components/home/AICoach";
import CommunityImpact from "@/components/home/CommunityImpact";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden bg-[#040816] text-white">

      <Navbar />

      <Hero />

      <StoryVideo />

      <Mission />

      <AwarenessExperience />

      <LivingEcosystem />

      <AICoach />

      <CommunityImpact />

      <Testimonials />

      <CTA />

      <Footer />

    </main>
  );
}