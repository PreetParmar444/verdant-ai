"use client";

import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent" />

      <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">

        <motion.div

          initial={{ opacity: 0, y: 40 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: .8 }}

        >

          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-6 py-3">

            <Globe2 size={18} />

            <span className="text-sm uppercase tracking-[4px]">

              About Verdant

            </span>

          </div>

          <h1 className="text-6xl font-black leading-tight md:text-8xl">

            We don't track

            <br />

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              carbon.

            </span>

            <br />

            We change behavior.

          </h1>

          <p className="mx-auto mt-10 max-w-4xl text-xl leading-10 text-slate-400">

            Climate awareness shouldn't feel like reading a spreadsheet.

            It should feel like watching your own world transform through

            thousands of tiny everyday decisions.

          </p>

        </motion.div>

      </div>

    </section>
  );
}