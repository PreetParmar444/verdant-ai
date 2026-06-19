"use client";
import Navbar from "@/components/layout/Navbar";

import DashboardHero from "@/components/dashboard/DashboardHero";
import CarbonScoreCard from "@/components/dashboard/CarbonScoreCard";
import AIInsightCard from "@/components/dashboard/AIInsightCard";
import ChallengeCard from "@/components/dashboard/ChallengeCard";
import QuickActions from "@/components/dashboard/QuickActions";
import EmissionBreakdown from "@/components/dashboard/EmissionBreakdown";
import WeeklyProgress from "@/components/dashboard/WeeklyProgress";
import CarbonPieChart from "@/components/analytics/CarbonPieChart";
import CarbonBarChart from "@/components/analytics/CarbonBarChart";
import CarbonSummary from "@/components/analytics/CarbonSummary";
import RecommendationCard from "@/components/analytics/RecommendationCard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { buildDashboardData } from "@/lib/dashboardData";
import useCarbon from "@/hooks/useCarbon";
export default function DashboardPage() {

  // Must be inside the function but before return
  const { profile } = useCarbon();

if (!profile) {
  return (
    <main className="min-h-screen bg-[#040816] text-white">
      <Navbar />

      <div className="flex min-h-screen items-center justify-center px-6">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">

          <h2 className="text-4xl font-bold">
            🌱 No Carbon Profile Found
          </h2>

          <p className="mt-4 text-slate-400">
            Calculate your carbon footprint first to unlock your dashboard.
          </p>

          <a
            href="/carbon"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-bold text-slate-900"
          >
            Calculate Carbon Footprint
          </a>

        </div>

      </div>

    </main>
  );
}

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-[#040816] text-white">

      <Navbar />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">

        <DashboardHero />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">

          <div className="lg:col-span-2">
            <CarbonScoreCard />
          </div>

          <AIInsightCard />

        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          <ChallengeCard />

          <QuickActions />

        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          <EmissionBreakdown />

          <WeeklyProgress />

        </div>

        {/* Analytics Section */}

        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          <CarbonSummary
            score={profile.score}
            total={profile.total}
          />

          <RecommendationCard
            transport={profile.transport}
          />

        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">

      <CarbonPieChart />

      <CarbonBarChart />

</div>

      </div>
      

    </main>
    </ProtectedRoute>
  );
}