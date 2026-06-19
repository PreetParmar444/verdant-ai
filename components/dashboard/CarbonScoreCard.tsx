"use client";

import { Leaf } from "lucide-react";
import { motion } from "framer-motion";

import useCarbon from "@/hooks/useCarbon";
import AnimatedStat from "@/components/dashboard/AnimatedStat";

export default function CarbonScoreCard() {
  const { profile } = useCarbon();

  if (!profile) {
    return (
      <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <h2 className="text-3xl font-bold text-white">
          No Carbon Data
        </h2>

        <p className="mt-4 text-slate-400">
          Calculate your carbon footprint to view your
          sustainability score and personalized insights.
        </p>
      </div>
    );
  }

  const percentage = Math.max(
    0,
    Math.min(profile.score / 10, 100)
  );

  const status =
    profile.score >= 850
      ? "Outstanding"
      : profile.score >= 700
      ? "Excellent"
      : profile.score >= 500
      ? "Good"
      : "Needs Improvement";

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Header */}

      <div className="flex items-center gap-5">
        <div className="rounded-2xl bg-emerald-500/20 p-4">
          <Leaf
            size={28}
            className="text-emerald-400"
          />
        </div>

        <div>
          <p className="text-slate-400">
            Sustainability Score
          </p>

          <h2 className="mt-2 text-6xl font-black text-white">
            <AnimatedStat end={profile.score} />
          </h2>
        </div>
      </div>

      {/* Progress */}

      <div className="mt-10 h-5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${percentage}%`,
          }}
          transition={{
            duration: 1.2,
          }}
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
        />
      </div>

      {/* Stats */}

      <div className="mt-10 grid grid-cols-2 gap-8">
        <div className="rounded-2xl bg-white/5 p-5">
          <p className="text-sm text-slate-400">
            Total Carbon
          </p>

          <h3 className="mt-2 text-3xl font-bold text-white">
            {profile.total.toFixed(1)} kg
          </h3>
        </div>

        <div className="rounded-2xl bg-white/5 p-5">
          <p className="text-sm text-slate-400">
            Status
          </p>

          <h3 className="mt-2 text-3xl font-bold text-emerald-400">
            {status}
          </h3>
        </div>
      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between rounded-2xl border border-emerald-400/10 bg-emerald-500/5 p-5">
        <div>
          <p className="text-sm text-slate-400">
            Eco Progress
          </p>

          <p className="mt-1 text-lg font-semibold">
            Keep reducing your emissions to improve your score.
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-slate-400">
            Progress
          </p>

          <p className="text-2xl font-bold text-emerald-400">
            {Math.round(percentage)}%
          </p>
        </div>
      </div>
    </motion.div>
  );
}