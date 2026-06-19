"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Globe2,
  Sparkles,
  ArrowRight,
  Leaf,
} from "lucide-react";

export default function CommunityHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#040816]">

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          <div>

            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

              <Sparkles size={16} />

              Climate Community

            </div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 text-6xl font-black leading-tight md:text-8xl"
            >

              Together,

              <br />

              we grow

              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

                {" "}stronger.

              </span>

            </motion.h1>

            <p className="mt-10 max-w-2xl text-xl leading-10 text-slate-400">

              Connect with climate explorers, complete
              sustainability challenges and collectively
              create measurable environmental impact.

            </p>

            <div className="mt-12 flex gap-5">

              <Link
                href="/dashboard"
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-5 font-bold text-slate-900 transition hover:scale-105"
              >

                Join Community

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

          <div className="flex justify-center">

            <div className="relative flex h-[500px] w-[500px] items-center justify-center">

              <motion.div

                animate={{
                  rotate: 360,
                }}

                transition={{
                  repeat: Infinity,
                  duration: 50,
                  ease: "linear",
                }}

                className="absolute h-full w-full rounded-full border border-emerald-400/20"

              />

              <div className="flex h-[260px] w-[260px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20">

                <Users
                  size={120}
                  className="text-emerald-400"
                />

              </div>

              <motion.div

                animate={{
                  y: [-8, 8, -8],
                }}

                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}

                className="absolute left-0 top-20 rounded-full bg-white/5 px-6 py-4 backdrop-blur-xl"

              >

                <Leaf className="text-emerald-400" />

              </motion.div>

              <motion.div

                animate={{
                  y: [8, -8, 8],
                }}

                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}

                className="absolute bottom-20 right-0 rounded-full bg-white/5 px-6 py-4 backdrop-blur-xl"

              >

                <Globe2 className="text-cyan-400" />

              </motion.div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}