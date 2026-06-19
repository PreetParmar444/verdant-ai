"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Leaf,
  Sparkles,
} from "lucide-react";

export default function WhyHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#040816]">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-20 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

        <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[150px]" />

      </div>

      {/* Floating Planet */}

      <motion.div
        animate={{
          y: [-20, 20, -20],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute right-[8%] top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full lg:block"
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 backdrop-blur-xl">

          <div className="flex h-[320px] w-[320px] items-center justify-center rounded-full border border-emerald-400/20 bg-gradient-to-br from-[#0d1830] to-[#06101d]">

            <Globe2
              size={180}
              className="text-emerald-400/90"
            />

          </div>

        </div>

      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 py-32">

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: .8,
          }}

          className="max-w-4xl"

        >

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-6 py-3">

            <Sparkles
              size={16}
              className="text-emerald-400"
            />

            <span className="text-sm font-semibold text-emerald-300">

              Awareness changes behavior

            </span>

          </div>

          <h1 className="mt-10 text-6xl font-black leading-none md:text-8xl">

            Carbon is

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              invisible.

            </span>

          </h1>

          <p className="mt-10 max-w-3xl text-xl leading-10 text-slate-400">

            You cannot see it.

            You cannot smell it.

            You cannot touch it.

            Yet every meal, every ride, every online order
            quietly changes the planet we all share.

          </p>

          <div className="mt-12 flex flex-wrap gap-5">

            <Link
              href="/awareness"
              className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-5 font-bold text-slate-900 transition hover:scale-105"
            >

              Discover Your Impact

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />

            </Link>

            <Link
              href="/"
              className="rounded-full border border-white/10 bg-white/5 px-8 py-5 font-semibold text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            >

              Back Home

            </Link>

          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

              <h2 className="text-4xl font-black text-emerald-400">

                37B+

              </h2>

              <p className="mt-3 leading-7 text-slate-400">

                tonnes of CO₂ released globally every year.

              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

              <h2 className="text-4xl font-black text-cyan-400">

                70%

              </h2>

              <p className="mt-3 leading-7 text-slate-400">

                of personal emissions come from everyday habits.

              </p>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

              <h2 className="text-4xl font-black text-green-400">

                1 Choice

              </h2>

              <p className="mt-3 leading-7 text-slate-400">

                can inspire an entire community to change.

              </p>

            </div>

          </div>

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

          className="mt-24 flex justify-center"

        >

          <div className="flex flex-col items-center">

            <div className="h-20 w-[2px] bg-gradient-to-b from-emerald-400 to-transparent" />

            <Leaf
              size={24}
              className="text-emerald-400 animate-pulse"
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}