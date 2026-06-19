"use client";

import { motion } from "framer-motion";
import { Gift, Crown, Trophy, Sparkles, CheckCircle2 } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { iconMap } from "@/lib/icons";

export default function Challenges() {
  const { challenges, completeChallengeStep, cityRank, xpToCatchUpToLeader, isLeader } =
    useDashboard();

  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">
      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">
            Challenges &amp; Rewards
          </span>
          <h2 className="mt-8 text-5xl font-black md:text-7xl">
            Sustainability
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">
              becomes addictive.
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">
            Complete real-life missions. Unlock forests, rivers, badges, XP
            and rare collectibles.
          </p>
        </div>

        {/* Challenge Cards */}
        <div className="mt-24 grid gap-8 lg:grid-cols-3">
          {challenges.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -12, scale: 1.03 }}
                className="group overflow-hidden rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <div className={`h-2 bg-gradient-to-r ${item.gradient}`} />
                <div className="p-8">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient}`}
                  >
                    <Icon size={30} className="text-slate-900" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-3xl font-black">{item.title}</h3>
                  <p className="mt-5 leading-8 text-slate-400">{item.description}</p>

                  <div className="mt-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Progress</span>
                      <span className="font-bold text-emerald-400">{item.progress}%</span>
                    </div>
                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        transition={{ duration: 1.2 }}
                        viewport={{ once: true }}
                        className={`h-full rounded-full bg-gradient-to-r ${item.gradient}`}
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-400">
                      +{item.xpReward} XP
                    </span>
                    <button
                      type="button"
                      disabled={item.completed}
                      onClick={() => completeChallengeStep(item.id)}
                      className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:bg-white/10 disabled:opacity-60"
                    >
                      {item.completed ? (
                        <>
                          <CheckCircle2 size={16} className="text-emerald-400" /> Completed
                        </>
                      ) : (
                        "Log today's progress"
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Rewards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-[34px] border border-yellow-400/20 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 p-8"
          >
            <Gift size={42} className="text-yellow-400" aria-hidden="true" />
            <h3 className="mt-6 text-3xl font-black">Mystery Drop</h3>
            <p className="mt-5 leading-8 text-slate-400">
              Complete any 3 challenges this month to unlock an exclusive
              animated ecosystem collectible.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-[34px] border border-purple-400/20 bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-8"
          >
            <Crown size={42} className="text-purple-400" aria-hidden="true" />
            <h3 className="mt-6 text-3xl font-black">Season Pass</h3>
            <p className="mt-5 leading-8 text-slate-400">
              Unlock exclusive ecosystem skins, wildlife, weather effects and
              city upgrades.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-[34px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-8"
          >
            <Trophy size={42} className="text-emerald-400" aria-hidden="true" />
            <h3 className="mt-6 text-3xl font-black">Monthly Champion</h3>
            <p className="mt-5 leading-8 text-slate-400">
              Finish in the Top 10 and plant a real tree sponsored by
              Verdant&apos;s climate partners.
            </p>
            <div className="mt-8 flex items-center gap-3 text-emerald-400">
              <Sparkles size={18} aria-hidden="true" />
              <span className="font-semibold">
                {isLeader
                  ? "Rank #1 • Holding the lead"
                  : `Rank #${cityRank} • Only ${xpToCatchUpToLeader} XP Away`}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}