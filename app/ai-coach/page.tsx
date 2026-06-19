import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatPreview from "@/components/ai-coach/ChatPreview";
import AICoachHero from "@/components/ai-coach/AICoachHero";
import AIRecommendations from "@/components/ai-coach/AIRecommendations";
import CarbonAnalyzer from "@/components/ai-coach/CarbonAnalyzer";
import DailyTips from "@/components/ai-coach/DailyTips";
import PersonalizedPlan from "@/components/ai-coach/PersonalizedPlan";
import AskAnything from "@/components/ai-coach/AskAnything";
import AICTA from "@/components/ai-coach/AICTA";
import RealChat from "@/components/ai-coach/RealChat";
export default function AICoachPage() {
  return (
    <main className="overflow-hidden bg-[#040816] text-white">
      

      <Navbar />
      <br />
      <br />
      <AICoachHero />

      <ChatPreview />
      <AIRecommendations />
      <CarbonAnalyzer />
      <DailyTips />
      <PersonalizedPlan />
      <AskAnything />
      <AICTA />
      <RealChat />
      <Footer />

    </main>
  );
}