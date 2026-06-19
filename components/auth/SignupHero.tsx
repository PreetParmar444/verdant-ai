"use client";

import { motion } from "framer-motion";
import {
  Leaf,
  Sparkles,
  Globe2,
  Trees,
} from "lucide-react";

export default function SignupHero() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute inset-0">

        <div className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">

        <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

          <Sparkles size={16} />

          Join Verdant

        </div>

        <motion.h1

          initial={{ opacity: 0, y: 30 }}

          animate={{ opacity: 1, y: 0 }}

          className="mt-10 text-6xl font-black md:text-8xl"

        >

          Start your

          <br />

          <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

            climate journey.

          </span>

        </motion.h1>

        <p className="mx-auto mt-10 max-w-3xl text-xl leading-10 text-slate-400">

          Build habits, earn rewards, grow your
          virtual ecosystem and contribute to a
          greener future with AI.

        </p>

        <div className="mt-20 flex flex-wrap justify-center gap-8">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

            <Leaf
              size={40}
              className="mx-auto text-emerald-400"
            />

            <h3 className="mt-6 text-4xl font-black">

              180K+

            </h3>

            <p className="mt-2 text-slate-400">

              Trees Grown

            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

            <Globe2
              size={40}
              className="mx-auto text-cyan-400"
            />

            <h3 className="mt-6 text-4xl font-black">

              850T

            </h3>

            <p className="mt-2 text-slate-400">

              CO₂ Awareness

            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

            <Trees
              size={40}
              className="mx-auto text-green-400"
            />

            <h3 className="mt-6 text-4xl font-black">

              25K+

            </h3>

            <p className="mt-2 text-slate-400">

              Community Members

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}