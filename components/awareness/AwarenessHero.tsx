"use client";

import { motion } from "framer-motion";
import { Globe2, Leaf, Sparkles } from "lucide-react";

export default function AwarenessHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040816] text-white">

      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[160px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

            <Sparkles size={16} />

            Carbon Awareness

          </div>

          <h1 className="mt-8 text-6xl font-black md:text-8xl">

            Make the

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}Invisible

            </span>

            <br />

            Visible

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-400">

            Every action leaves a carbon footprint.
            Verdant transforms invisible emissions into
            beautiful stories, interactive experiences,
            and meaningful climate awareness.

          </p>

          <div className="mt-16 flex justify-center">

            <div className="flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20">

              <Globe2
                size={110}
                className="text-emerald-400"
              />

            </div>

          </div>

          <div className="mt-10 flex justify-center">

            <Leaf
              size={36}
              className="text-emerald-400"
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}