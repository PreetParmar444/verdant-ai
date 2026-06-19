"use client";

import { motion } from "framer-motion";

export default function DashboardHero() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="rounded-[40px] border border-white/10 bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-transparent p-10 backdrop-blur-xl"
    >

      <p className="text-emerald-400">

        Welcome Back 👋

      </p>

      <h1 className="mt-4 text-6xl font-black">

        Your Sustainability Dashboard

      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">

        Track your carbon footprint, complete weekly
        challenges, earn XP, and receive personalized
        AI recommendations to create a greener future.

      </p>

    </motion.section>
  );
}