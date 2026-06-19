"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingDown } from "lucide-react";

import useCarbon from "@/hooks/useCarbon";

export default function AIInsightCard() {
  const { profile } = useCarbon();

  const insight = profile
    ? `Transport contributes ${Math.round(
        (profile.transport / profile.total) * 100
      )}% of your total carbon emissions. Switching to public transport twice a week could significantly reduce your monthly footprint while improving your sustainability score.`
    : "Calculate your carbon footprint to receive personalized AI insights.";

  const reduction = profile
    ? Math.round(profile.total * 0.12)
    : 0;

  const reductionPercentage = profile
    ? Math.round((reduction / profile.total) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="rounded-[36px] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-900/30 to-transparent p-8 backdrop-blur-xl"
    >
      {/* Header */}

      <div className="flex items-center gap-4">
        <div className="rounded-2xl bg-cyan-500/20 p-4">
          <Sparkles
            size={28}
            className="text-cyan-400"
          />
        </div>

        <div>
          <p className="text-cyan-400">
            AI Insight
          </p>

          <h2 className="text-3xl font-black text-white">
            Verdant AI
          </h2>
        </div>
      </div>

      {/* Insight */}

      <div className="mt-8 rounded-2xl bg-white/5 p-5">
        <p className="leading-8 text-slate-300">
          {insight}
        </p>
      </div>

      {/* Reduction Card */}

      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-emerald-400/10 bg-emerald-500/5 p-5">
        <div className="rounded-xl bg-emerald-500/10 p-3">
          <TrendingDown
            size={26}
            className="text-emerald-400"
          />
        </div>

        <div className="flex-1">
          <p className="text-sm text-slate-400">
            Potential Monthly Reduction
          </p>

          <h3 className="mt-1 text-2xl font-bold text-emerald-400">
            {profile
              ? `${reduction} kg CO₂`
              : "--"}
          </h3>
        </div>

        <div className="text-right">
          <p className="text-sm text-slate-400">
            Improvement
          </p>

          <p className="text-xl font-bold text-cyan-400">
            {profile
              ? `-${reductionPercentage}%`
              : "--"}
          </p>
        </div>
      </div>

      {/* Footer */}

      <div className="mt-8 rounded-2xl border border-cyan-400/10 bg-cyan-500/5 p-4">
        <p className="text-sm leading-7 text-slate-300">
          🌱 Small daily changes create long-term environmental impact.
          Complete your weekly challenge and recalculate your footprint to
          track your progress over time.
        </p>
      </div>
    </motion.div>
  );
}