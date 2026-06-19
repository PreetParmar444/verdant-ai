"use client";

import { motion } from "framer-motion";
import { Flame, CheckCircle2, Trophy, CalendarDays } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { iconMap } from "@/lib/icons";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function HabitTracker() {
  const { habits, weekCompletion, toggleHabitDay, leaderboard, profile } =
    useDashboard();
  const currentUser = leaderboard.find((entry) => entry.isCurrentUser);
  const daysUntilNextBadge = 7 - weekCompletion.filter(Boolean).length;

  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">
      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">
            Habit Builder
          </span>
          <h2 className="mt-8 text-5xl md:text-7xl font-black">
            Small habits.
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">
              Massive impact.
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">
            Sustainability isn&apos;t a one-time action. It&apos;s thousands
            of tiny decisions repeated every day.
          </p>
        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-[1.3fr_.7fr]">
          {/* Habits */}
          <div className="space-y-6">
            {habits.map((habit, index) => {
              const Icon = iconMap[habit.icon];
              return (
                <motion.div
                  key={habit.id}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${habit.gradient}`}
                      >
                        <Icon size={30} className="text-slate-900" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{habit.title}</h3>
                        <p className="text-slate-500">{habit.streakDays} Days streak</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <h3 className="text-3xl font-black text-emerald-400">
                        {habit.progress}%
                      </h3>
                    </div>
                  </div>

                  <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${habit.progress}%` }}
                      transition={{ duration: 1.4 }}
                      viewport={{ once: true }}
                      className={`h-full rounded-full bg-gradient-to-r ${habit.gradient}`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right */}
          <div className="space-y-6">
            {/* Streak */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[34px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-8"
            >
              <Flame size={45} className="text-orange-400" aria-hidden="true" />
              <h2 className="mt-6 text-6xl font-black">
                {currentUser?.streakDays ?? 0}
              </h2>
              <p className="mt-2 text-lg text-slate-300">Day Streak</p>

              <div className="mt-8 flex justify-between">
                {weekCompletion.map((done, index) => (
                  <button
                    key={DAY_LABELS[index]}
                    type="button"
                    onClick={() => toggleHabitDay(index)}
                    aria-label={`Mark ${DAY_LABELS[index]} as ${done ? "not done" : "done"}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                      done
                        ? "bg-emerald-400 text-slate-900"
                        : "bg-white/10 text-slate-500 hover:bg-white/20"
                    }`}
                  >
                    <CheckCircle2 size={18} />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Achievement */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-[34px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <Trophy size={44} className="text-yellow-400" aria-hidden="true" />
              <h3 className="mt-6 text-3xl font-black">{profile.levelTitle}</h3>
              <p className="mt-4 leading-8 text-slate-400">
                You&apos;re performing better than{" "}
                <span className="font-bold text-white">
                  {profile.sustainabilityPercentile}%
                </span>{" "}
                of users this month.
              </p>
            </motion.div>

            {/* Calendar */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-[34px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <CalendarDays size={42} className="text-cyan-400" aria-hidden="true" />
              <h3 className="mt-6 text-3xl font-black">Next Goal</h3>
              <p className="mt-4 leading-8 text-slate-400">
                {daysUntilNextBadge > 0 ? (
                  <>
                    Complete{" "}
                    <span className="font-bold text-emerald-400">
                      {daysUntilNextBadge} more day{daysUntilNextBadge === 1 ? "" : "s"}
                    </span>{" "}
                    this week to unlock the{" "}
                    <span className="font-bold text-cyan-400">Forest Guardian</span> badge.
                  </>
                ) : (
                  <>
                    Perfect week! The{" "}
                    <span className="font-bold text-cyan-400">Forest Guardian</span> badge
                    is yours.
                  </>
                )}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}