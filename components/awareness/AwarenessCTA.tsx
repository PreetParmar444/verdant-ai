"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Globe2,
  Sparkles,
  Users,
  Trees,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "25K+",
    label: "Climate Explorers",
  },
  {
    icon: Trees,
    value: "120K",
    label: "Virtual Trees Grown",
  },
  {
    icon: Globe2,
    value: "850T",
    label: "CO₂ Awareness Created",
  },
];

export default function AwarenessCTA() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-40">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[200px]" />

        <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-green-500/10 blur-[120px]" />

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

          className="overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-14 backdrop-blur-2xl"

        >

          <div className="text-center">

            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-300">

              <Sparkles size={16} />

              Every Action Creates Change

            </div>

            <h2 className="mt-10 text-5xl font-black leading-tight md:text-7xl">

              Awareness

              <br />

              becomes

              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

                {" "}Action.
              </span>

            </h2>

            <p className="mx-auto mt-10 max-w-4xl text-xl leading-10 text-slate-400">

              Verdant transforms invisible carbon into
              stories, ecosystems and meaningful habits.

              Join thousands of people building a cleaner
              future one decision at a time.

            </p>

          </div>

          {/* Stats */}

          <div className="mt-20 grid gap-8 md:grid-cols-3">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div

                  key={item.label}

                  initial={{
                    opacity: 0,
                    y: 40,
                  }}

                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    delay: index * 0.15,
                  }}

                  viewport={{
                    once: true,
                  }}

                  whileHover={{
                    scale: 1.03,
                  }}

                  className="rounded-[30px] border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl"

                >

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                    <Icon
                      size={32}
                      className="text-slate-900"
                    />

                  </div>

                  <h3 className="mt-8 text-5xl font-black">

                    {item.value}

                  </h3>

                  <p className="mt-4 text-slate-400">

                    {item.label}

                  </p>

                </motion.div>

              );

            })}

          </div>

          {/* CTA */}

          <div className="mt-20 flex flex-col items-center justify-center gap-6 md:flex-row">

            <Link
              href="/dashboard"
              className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-10 py-5 text-lg font-bold text-slate-900 transition hover:scale-105"
            >

              Start Your Journey

              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />

            </Link>

            <Link
              href="/community"
              className="rounded-full border border-white/10 bg-white/5 px-10 py-5 text-lg font-semibold transition hover:border-emerald-400/30 hover:bg-white/10"
            >

              Join Community

            </Link>

          </div>

          {/* Bottom Quote */}

          <div className="mt-24 border-t border-white/10 pt-14">

            <div className="flex flex-col items-center text-center">

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/20 to-cyan-400/20">

                <Leaf
                  size={42}
                  className="text-emerald-400"
                />

              </div>

              <p className="mt-10 max-w-4xl text-3xl font-light leading-relaxed text-slate-300">

                "We don't protect what we don't understand.

                Awareness is the seed from which every
                sustainable action grows."

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}