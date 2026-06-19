"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-40">

      {/* Background Glow */}

      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-500/20 via-cyan-500/10 to-transparent blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-14 backdrop-blur-3xl"
        >

          <div className="mx-auto max-w-5xl text-center">

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-6 py-3">

              <Sparkles
                size={18}
                className="text-emerald-400"
              />

              <span className="text-sm font-semibold tracking-wide text-emerald-300">

                Build habits. Build forests. Build the future.

              </span>

            </div>

            <h2 className="text-5xl font-black leading-tight md:text-7xl">

              The planet changes

              <br />

              when

              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">

                {" "}you do.

              </span>

            </h2>

            <p className="mx-auto mt-10 max-w-3xl text-xl leading-10 text-slate-300">

              Join thousands of people transforming everyday
              choices into measurable environmental impact.

              One commute.

              One meal.

              One decision at a time.

            </p>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-6">

              <Link
                href="/dashboard"
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-10 py-5 text-lg font-bold text-slate-900 transition duration-300 hover:scale-105"
              >

                Start Your Journey

                <ArrowRight
                  size={20}
                  className="transition group-hover:translate-x-1"
                />

              </Link>

              <Link
                href="/about"
                className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-10 py-5 text-lg font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-cyan-400/40 hover:bg-white/10"
              >

                <PlayCircle size={20} />

                Learn More

              </Link>

            </div>

            <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">

              <div>

                <h3 className="text-4xl font-black text-emerald-400">

                  12K+

                </h3>

                <p className="mt-2 text-slate-400">

                  Active Users

                </p>

              </div>

              <div>

                <h3 className="text-4xl font-black text-cyan-400">

                  42K+

                </h3>

                <p className="mt-2 text-slate-400">

                  Trees Grown

                </p>

              </div>

              <div>

                <h3 className="text-4xl font-black text-yellow-300">

                  1.8M

                </h3>

                <p className="mt-2 text-slate-400">

                  Green XP Earned

                </p>

              </div>

              <div>

                <h3 className="text-4xl font-black text-white">

                  58

                </h3>

                <p className="mt-2 text-slate-400">

                  Cities Connected

                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}