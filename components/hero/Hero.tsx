"use client";

import AuroraBackground from "@/components/background/AuroraBackground";
import FloatingParticles from "@/components/background/FloatingParticles";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#040816]">

    <AuroraBackground />

     <FloatingParticles /> 

      {/* Background Glow */}

      <div className="absolute inset-0">

        <div className="absolute left-[-200px] top-[-200px] h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-[140px]" />

        <div className="absolute right-[-150px] top-[100px] h-[400px] w-[400px] rounded-full bg-cyan-500/20 blur-[140px]" />

        <div className="absolute bottom-[-100px] left-[35%] h-[350px] w-[350px] rounded-full bg-violet-500/20 blur-[140px]" />

      </div>

      {/* Grid */}

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
          linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),
          linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center px-6 pt-24 text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
          }}
          className="mb-8 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-6 py-3"
        >
          <span className="text-sm font-medium text-emerald-300">

            🌍 18,420 people are reducing emissions right now

          </span>
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .2,
            duration: .8,
          }}
          className="max-w-5xl text-5xl font-black leading-tight tracking-tight text-white md:text-7xl"
        >
          Every Choice

          <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">

            {" "}Shapes{" "}

          </span>

          The Planet You Leave Behind
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .4,
          }}
          className="mt-8 max-w-3xl text-lg leading-8 text-slate-400 md:text-xl"
        >
          Verdant transforms invisible carbon emissions into beautiful
          stories, immersive experiences, and daily actions that create
          lasting environmental habits.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .6,
          }}
          className="mt-12 flex flex-col gap-5 sm:flex-row"
        >
          <Link
            href="/awareness"
            className="group flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-semibold text-slate-900 transition hover:scale-105"
          >
            Start Your Journey

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />

          </Link>

          <Link
            href="/about"
            className="flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold backdrop-blur-xl transition hover:bg-white/10"
          >
            <PlayCircle size={20} />

            Watch Story

          </Link>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
          }}
          className="mt-20 grid w-full max-w-5xl grid-cols-2 gap-5 md:grid-cols-4"
        >
          <Stat
            value="24%"
            label="Average Reduction"
          />

          <Stat
            value="1.8M"
            label="Actions Completed"
          />

          <Stat
            value="52K"
            label="Trees Visualized"
          />

          <Stat
            value="97%"
            label="Habit Retention"
          />
        </motion.div>

      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">

        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="flex flex-col items-center"
        >
          <div className="h-14 w-8 rounded-full border border-white/20 p-2">

            <div className="h-2 w-2 rounded-full bg-emerald-400" />

          </div>

        </motion.div>

      </div>

    </section>
  );
}

function Stat({

  value,

  label,

}: {

  value: string;

  label: string;

}) {

  return (

    <motion.div

      whileHover={{
        y: -6,
      }}

      className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl"

    >

      <h2 className="text-3xl font-black text-emerald-400">

        {value}

      </h2>

      <p className="mt-2 text-sm text-slate-400">

        {label}

      </p>

    </motion.div>

  );

}