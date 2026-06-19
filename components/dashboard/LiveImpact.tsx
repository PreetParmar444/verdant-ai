"use client";

import { motion } from "framer-motion";
import { Leaf, Trees, Coins, Trophy, Flame, TrendingDown } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function LiveImpact() {
  const { profile, footprint, leaderboard, cityRank } = useDashboard();
  const currentUser = leaderboard.find((entry) => entry.isCurrentUser);

  const stats = [
    {
      title: "Today's CO₂",
      value: `${footprint.todayKg} kg`,
      change: `${footprint.vsLastWeekPercent}%`,
      icon: TrendingDown,
    },
    {
      title: "Trees Saved",
      value: `${profile.treesRestored}`,
      change: "+4",
      icon: Trees,
    },
    {
      title: "Green Coins",
      value: profile.greenCoins.toLocaleString(),
      change: "+85",
      icon: Coins,
    },
    {
      title: "Current Level",
      value: `${profile.level}`,
      change: profile.levelTitle,
      icon: Trophy,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#040816] py-28">
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[170px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Live Command Center
          </span>
          <h2 className="mt-8 text-5xl font-black md:text-6xl">
            Your impact is
            <span className="block bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">
              happening right now.
            </span>
          </h2>
          <p className="mt-8 max-w-3xl text-xl leading-10 text-slate-400">
            Every sustainable decision updates your world instantly. Your
            footprint isn&apos;t a report — it&apos;s a living experience.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                    <Icon size={30} className="text-slate-900" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-2 text-sm font-bold text-emerald-400">
                    {item.change}
                  </span>
                </div>
                <p className="mt-8 text-slate-400">{item.title}</p>
                <h3 className="mt-3 text-5xl font-black">{item.value}</h3>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Grid */}
        <div className="mt-20 grid gap-8 lg:grid-cols-[1.4fr_.9fr]">
          {/* Progress */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400">Weekly Progress</p>
                <h3 className="mt-2 text-4xl font-black">
                  {profile.weeklyGoalPercent}% Goal Completed
                </h3>
              </div>
              <Flame size={42} className="text-orange-400" aria-hidden="true" />
            </div>

            <div className="mt-10 h-5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${profile.weeklyGoalPercent}%` }}
                transition={{ duration: 1.4 }}
                viewport={{ once: true }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300"
              />
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="text-3xl font-black text-emerald-400">
                  {currentUser?.streakDays ?? 0}
                </h3>
                <p className="mt-2 text-sm text-slate-500">Day Streak</p>
              </div>
              <div>
                <h3 className="text-3xl font-black text-cyan-400">
                  {footprint.weeklyCo2SavedKg}kg
                </h3>
                <p className="mt-2 text-sm text-slate-500">Saved</p>
              </div>
              <div>
                <h3 className="text-3xl font-black text-yellow-400">#{cityRank}</h3>
                <p className="mt-2 text-sm text-slate-500">City Rank</p>
              </div>
            </div>
          </motion.div>

          {/* AI Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center rounded-[36px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-transparent p-10"
          >
            <div className="flex h-36 w-36 items-center justify-center rounded-full border-8 border-emerald-400/20">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400">
                <Leaf size={54} className="text-slate-900" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-8 text-slate-400">AI Sustainability Score</p>
            <h2 className="mt-2 text-7xl font-black text-emerald-400">
              {profile.sustainabilityScore}
            </h2>
            <p className="mt-4 text-center leading-8 text-slate-400">
              Better than{" "}
              <span className="font-bold text-white">
                {profile.sustainabilityPercentile}%
              </span>{" "}
              of users in your city.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}