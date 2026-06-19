"use client";

import { motion } from "framer-motion";
import { Target, Trophy } from "lucide-react";

export default function ChallengeCard() {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
      }}
      className="rounded-[36px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-transparent p-8 backdrop-blur-xl"
    >

      <div className="flex items-center gap-4">

        <div className="rounded-2xl bg-emerald-500/20 p-4">

          <Target className="text-emerald-400" />

        </div>

        <div>

          <p className="text-emerald-400">

            Weekly Challenge

          </p>

          <h2 className="text-3xl font-black">

            Walk 15 km

          </h2>

        </div>

      </div>

      <p className="mt-8 text-lg leading-8 text-slate-300">

        Replace short vehicle trips with walking.
        Every kilometer walked helps reduce emissions
        and improves your health.

      </p>

      <div className="mt-10">

        <div className="mb-3 flex justify-between">

          <span>Progress</span>

          <span>9 / 15 km</span>

        </div>

        <div className="h-4 rounded-full bg-white/10">

          <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />

        </div>

      </div>

      <div className="mt-10 flex items-center gap-4 rounded-2xl bg-white/5 p-5">

        <Trophy className="text-yellow-400" />

        <div>

          <p className="text-sm text-slate-400">

            Reward

          </p>

          <h3 className="text-2xl font-bold">

            +300 XP

          </h3>

        </div>

      </div>

    </motion.div>
  );
}