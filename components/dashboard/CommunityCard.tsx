"use client";

import { motion } from "framer-motion";
import { Users, Trophy, Flame, Star, ArrowUpRight } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { iconMap } from "@/lib/icons";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function CommunityCard() {
  const { leaderboard, communityGroups, cityWeeklyMissionPercent } = useDashboard();

  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">
      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            Community Impact
          </span>
          <h2 className="mt-8 text-5xl md:text-7xl font-black">
            Change happens
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">
              together.
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">
            Compete with friends, colleges, offices and cities. Sustainability
            becomes easier when everyone grows together.
          </p>
        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-black">Ahmedabad Leaderboard</h3>
                <p className="mt-2 text-slate-500">Weekly Green Champions</p>
              </div>
              <Users size={34} className="text-emerald-400" aria-hidden="true" />
            </div>

            <div className="mt-10 space-y-5">
              {leaderboard.map((user, index) => (
                <motion.div
                  key={user.id}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-center justify-between rounded-3xl border p-6 transition ${
                    user.isCurrentUser
                      ? "border-emerald-400/30 bg-emerald-500/10"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <div className="text-3xl" aria-hidden="true">
                      {MEDALS[index] ?? "⭐"}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">{user.name}</h4>
                      <p className="text-slate-500">{user.streakDays} Days</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <h4 className="text-xl font-black text-emerald-400">
                      {user.xp.toLocaleString()} XP
                    </h4>
                    <ArrowUpRight className="ml-auto mt-2 text-cyan-400" size={18} aria-hidden="true" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side */}
          <div className="space-y-6">
            {communityGroups.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                      <Icon size={26} className="text-slate-900" aria-hidden="true" />
                    </div>
                    <Star size={22} className="text-yellow-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-7 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-slate-400">{item.value}</p>
                  <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progressPercent}%` }}
                      transition={{ duration: 1.2 }}
                      viewport={{ once: true }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    />
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-[30px] border border-orange-400/20 bg-gradient-to-r from-orange-500/10 to-red-500/10 p-8"
            >
              <Flame size={42} className="text-orange-400" aria-hidden="true" />
              <h3 className="mt-5 text-3xl font-black">Weekly Mission</h3>
              <p className="mt-4 leading-8 text-slate-300">
                If your city collectively saves{" "}
                <span className="font-bold text-emerald-400">500kg CO₂</span>{" "}
                this week, everyone unlocks a{" "}
                <span className="font-bold text-cyan-400">Rare Rainforest Theme.</span>
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Trophy className="text-yellow-400" size={24} aria-hidden="true" />
                <span className="font-semibold text-yellow-300">
                  Current Progress: {cityWeeklyMissionPercent}%
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}