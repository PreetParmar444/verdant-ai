"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Brain,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export default function AICoachHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#040816]">

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          <div>

            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">

              <Sparkles size={16} />

              AI Climate Assistant

            </div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 text-6xl font-black leading-tight md:text-8xl"
            >

              Your Personal

              <br />

              <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

                Climate Coach

              </span>

            </motion.h1>

            <p className="mt-10 max-w-2xl text-xl leading-10 text-slate-400">

              Ask questions, receive personalized
              sustainability advice, generate carbon
              stories and build greener habits with AI.

            </p>

            <div className="mt-12 flex gap-5">

              <Link
                href="/dashboard"
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-5 font-bold text-slate-900 transition hover:scale-105"
              >

                Start Chatting

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

          <div className="flex justify-center">

            <div className="relative flex h-[520px] w-[520px] items-center justify-center">

              <motion.div

                animate={{
                  rotate: 360,
                }}

                transition={{
                  repeat: Infinity,
                  duration: 50,
                  ease: "linear",
                }}

                className="absolute h-full w-full rounded-full border border-cyan-400/20"

              />

              <div className="flex h-[260px] w-[260px] items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/20 to-emerald-400/20">

                <Bot
                  size={120}
                  className="text-cyan-400"
                />

              </div>

              <motion.div

                animate={{
                  y: [-10, 10, -10],
                }}

                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}

                className="absolute left-0 top-20 rounded-full bg-white/5 p-5"

              >

                <Brain
                  className="text-emerald-400"
                  size={34}
                />

              </motion.div>

              <motion.div

                animate={{
                  y: [10, -10, 10],
                }}

                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}

                className="absolute bottom-20 right-0 rounded-full bg-white/5 p-5"

              >

                <MessageCircle
                  className="text-cyan-400"
                  size={34}
                />

              </motion.div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}