"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Leaf,
  Sparkles,
  ArrowRight,
  Globe2,
} from "lucide-react";

export default function AuthHero() {
  return (
    <section className="relative flex min-h-screen overflow-hidden bg-[#040816]">

      <div className="absolute inset-0">

        <div className="absolute left-0 top-0 h-[700px] w-[700px] rounded-full bg-emerald-500/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-[700px] w-[700px] rounded-full bg-cyan-500/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-6">

        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <div>

            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

              <Sparkles size={16} />

              AI Powered Sustainability

            </div>

            <motion.h1

              initial={{
                opacity: 0,
                y: 40,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              className="mt-10 text-6xl font-black leading-tight md:text-8xl"

            >

              Welcome

              <br />

              Back.

            </motion.h1>

            <p className="mt-10 max-w-xl text-xl leading-10 text-slate-400">

              Continue your climate journey,
              track your impact, earn rewards
              and grow your virtual ecosystem.

            </p>

            <div className="mt-14 flex gap-6">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

                <Bot className="text-cyan-400" size={34} />

                <h3 className="mt-4 text-3xl font-black">

                  50K+

                </h3>

                <p className="text-slate-400">

                  AI Conversations

                </p>

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

                <Leaf className="text-emerald-400" size={34} />

                <h3 className="mt-4 text-3xl font-black">

                  180K+

                </h3>

                <p className="text-slate-400">

                  Trees Grown

                </p>

              </div>

            </div>

          </div>

          {/* Right Placeholder */}

          <div className="flex justify-center">

            <div className="flex h-[450px] w-[450px] items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 backdrop-blur-xl">

              <Globe2
                size={180}
                className="text-cyan-400"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}