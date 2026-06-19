"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Globe2,
  Sparkles,
} from "lucide-react";

export default function WhyCTA() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-white/5 via-white/10 to-white/5 backdrop-blur-2xl"
        >

          <div className="grid items-center lg:grid-cols-2">

            {/* Left */}

            <div className="p-12 md:p-20">

              <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-3">

                <Sparkles
                  size={16}
                  className="text-emerald-400"
                />

                <span className="text-sm font-semibold text-emerald-300">

                  The journey starts here

                </span>

              </div>

              <h2 className="mt-8 text-5xl font-black leading-tight md:text-7xl">

                Don't just

                <br />

                <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

                  calculate.

                </span>

                <br />

                Understand.

              </h2>

              <p className="mt-8 max-w-xl text-xl leading-10 text-slate-400">

                Turn invisible emissions into meaningful stories,
                build sustainable habits,
                grow your virtual ecosystem,
                and inspire your community to create real climate impact.

              </p>

              <div className="mt-12 flex flex-wrap gap-5">

                <Link
                  href="/dashboard"
                  className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-5 text-lg font-bold text-slate-900 transition hover:scale-105"
                >
                  Start Your Journey

                  <ArrowRight
                    size={20}
                    className="transition group-hover:translate-x-1"
                  />

                </Link>

                <Link
                  href="/about"
                  className="rounded-full border border-white/10 bg-white/5 px-8 py-5 font-semibold text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  Learn More

                </Link>

              </div>

            </div>

            {/* Right */}

            <div className="relative flex min-h-[650px] items-center justify-center overflow-hidden">

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 80,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[420px] w-[420px] rounded-full border border-emerald-400/20"
              />

              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 60,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute h-[320px] w-[320px] rounded-full border border-cyan-400/20"
              />

              <motion.div
                animate={{
                  y: [-15, 15, -15],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                }}
                className="flex h-[180px] w-[180px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 shadow-[0_0_120px_rgba(16,185,129,0.35)]"
              >

                <Globe2
                  size={90}
                  className="text-slate-900"
                />

              </motion.div>

              <motion.div
                animate={{
                  y: [-10, 10, -10],
                  x: [-5, 5, -5],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                className="absolute left-20 top-24 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
              >

                <Leaf
                  className="text-emerald-400"
                  size={30}
                />

                <p className="mt-3 text-sm text-slate-400">

                  23 Day

                </p>

                <h4 className="text-xl font-bold">

                  Green Streak

                </h4>

              </motion.div>

              <motion.div
                animate={{
                  y: [10, -10, 10],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                }}
                className="absolute bottom-24 right-20 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
              >

                <p className="text-sm text-slate-400">

                  Trees Restored

                </p>

                <h3 className="mt-2 text-4xl font-black text-emerald-400">

                  +128

                </h3>

              </motion.div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}