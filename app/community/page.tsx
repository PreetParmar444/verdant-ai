import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import CommunityHero from "@/components/community/CommunityHero";
import GlobalStats from "@/components/community/GlobalStats";
import Leaderboard from "@/components/community/Leadboard";
import Challenges from "@/components/community/Challenges";
import GreenGroups from "@/components/community/GreenGroups";
import SuccessStories from "@/components/community/SuccessStories";
import LiveActivity from "@/components/community/LiveActivity";
import CommunityCTA from "@/components/community/CommunityCTA";
export default function CommunityPage() {
  return (
    <main className="overflow-hidden bg-[#040816] text-white">

      <Navbar />
      <br />
      <br />
      <br />
      <br />
      <CommunityHero />
        <GlobalStats />
        <Leaderboard />
        <Challenges />

<SuccessStories />

<GreenGroups />

<LiveActivity />
<CommunityCTA />
      <Footer />

    </main>
  );
}