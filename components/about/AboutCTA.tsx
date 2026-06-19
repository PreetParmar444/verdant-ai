"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutCTA() {
  return (
    <section className="bg-[#040816] py-32">

      <div className="mx-auto max-w-6xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[48px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent p-16 text-center backdrop-blur-xl"
        >

          <p className="text-sm uppercase tracking-[5px] text-emerald-400">

            Join The Movement

          </p>

          <h2 className="mt-6 text-5xl font-black md:text-7xl">

            Awareness today.

            <br />

            Action forever.

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-300">

            Every sustainable habit begins with understanding.

            Start your journey and watch your choices transform
            a living digital ecosystem.

          </p>

          <Link
            href="/dashboard"
            className="mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-10 py-5 text-lg font-bold text-slate-900 transition hover:scale-105"
          >

            Explore Verdant

            <ArrowRight size={20} />

          </Link>

        </motion.div>

      </div>

    </section>
  );
}