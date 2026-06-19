"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Leaf, Rocket, Trophy, Trees } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function DashboardCTA() {
  const { profile, footprint, xpToNextLevel } = useDashboard();

  return (
    <section className="relative overflow-hidden bg-[#07101d] py-36">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />
        <div className="absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[42px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-14 backdrop-blur-2xl"
        >
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">
                <Sparkles size={16} aria-hidden="true" />
                Keep Growing
              </div>
              <h2 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
                The planet
                <br />
                remembers
                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">
                  {" "}every choice.
                </span>
              </h2>
              <p className="mt-8 max-w-2xl text-xl leading-10 text-slate-400">
                Every commute, every meal, every purchase, every habit slowly
                transforms your virtual ecosystem while reducing real-world
                emissions.
              </p>

              <div className="mt-12 flex flex-wrap gap-5">
                <Link
                  href="/community"
                  className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-5 font-bold text-slate-900 transition hover:scale-105"
                >
                  Join Community
                  <ArrowRight size={20} className="transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/awareness"
                  className="rounded-full border border-white/10 bg-white/5 px-8 py-5 font-semibold transition hover:border-emerald-400/30 hover:bg-white/10"
                >
                  Explore Awareness
                </Link>
              </div>
            </div>

            {/* Right */}
            <div className="grid gap-6">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <Leaf size={38} className="text-emerald-400" aria-hidden="true" />
                  <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-300">
                    Today
                  </span>
                </div>
                <h3 className="mt-6 text-4xl font-black">
                  {footprint.co2SavedTodayKg} kg CO₂
                </h3>
                <p className="mt-3 text-slate-400">
                  Saved compared to your average day.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <Trees size={38} className="text-cyan-400" aria-hidden="true" />
                  <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-bold text-cyan-300">
                    Forest
                  </span>
                </div>
                <h3 className="mt-6 text-4xl font-black">
                  {profile.treesRestored} Trees
                </h3>
                <p className="mt-3 text-slate-400">
                  Restored inside your virtual ecosystem.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-8 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <Rocket size={38} className="text-yellow-400" aria-hidden="true" />
                  <Trophy size={28} className="text-yellow-400" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-4xl font-black">Next Level</h3>
                <p className="mt-3 leading-8 text-slate-300">
                  Only <span className="font-bold text-emerald-400">{xpToNextLevel} XP</span>{" "}
                  away from unlocking{" "}
                  <span className="font-bold text-cyan-400">{profile.nextLevelTitle}.</span>
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}