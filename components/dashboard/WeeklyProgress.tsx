"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

import useCarbon from "@/hooks/useCarbon";

export default function WeeklyProgress() {
  const { profile } = useCarbon();

  const base = profile
    ? Math.round(profile.score / 10)
    : 70;

  const week = [
    {
      day: "Mon",
      score: Math.max(base - 4, 20),
    },
    {
      day: "Tue",
      score: Math.max(base, 20),
    },
    {
      day: "Wed",
      score: Math.max(base - 6, 20),
    },
    {
      day: "Thu",
      score: Math.max(base + 2, 20),
    },
    {
      day: "Fri",
      score: Math.max(base - 3, 20),
    },
    {
      day: "Sat",
      score: Math.max(base - 8, 20),
    },
    {
      day: "Sun",
      score: Math.max(base + 5, 20),
    },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Header */}

      <div className="flex items-center gap-4">
        <div className="rounded-2xl bg-cyan-500/20 p-4">
          <CalendarDays
            size={28}
            className="text-cyan-400"
          />
        </div>

        <div>
          <h2 className="text-3xl font-black text-white">
            Weekly Progress
          </h2>

          <p className="text-slate-400">
            Sustainability Score
          </p>
        </div>
      </div>

      {/* Chart */}

      <div className="mt-10 flex h-56 items-end justify-between gap-3">

        {week.map((item) => (

          <div
            key={item.day}
            className="flex flex-1 flex-col items-center"
          >

            <motion.div
              initial={{
                height: 0,
              }}
              animate={{
                height: `${item.score * 2}px`,
              }}
              transition={{
                duration: 1,
                delay: 0.1,
              }}
              className="w-full rounded-t-2xl bg-gradient-to-t from-emerald-400 to-cyan-400"
            />

            <span className="mt-3 text-sm text-slate-400">

              {item.day}

            </span>

            <span className="mt-1 text-xs font-semibold text-emerald-400">

              {item.score}

            </span>

          </div>

        ))}

      </div>

      {/* Footer */}

      <div className="mt-8 rounded-2xl border border-cyan-400/10 bg-cyan-500/5 p-5">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-slate-400">

              Weekly Average

            </p>

            <h3 className="mt-1 text-2xl font-bold text-white">

              {Math.round(
                week.reduce(
                  (sum, item) => sum + item.score,
                  0
                ) / week.length
              )}

            </h3>

          </div>

          <div className="text-right">

            <p className="text-sm text-slate-400">

              Trend

            </p>

            <h3 className="mt-1 text-2xl font-bold text-emerald-400">

              ↗ Improving

            </h3>

          </div>

        </div>

      </div>
    </motion.div>
  );
}