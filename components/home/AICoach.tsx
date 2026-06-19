"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Send,
  TrendingDown,
  Leaf,
  Target,
  Brain,
  ArrowRight,
} from "lucide-react";

const insights = [
  {
    icon: TrendingDown,
    title: "Transport Win",
    value: "-18%",
    description: "Using metro this week saved enough carbon to power 540 phone charges.",
    color: "text-emerald-400",
  },
  {
    icon: Leaf,
    title: "Food Impact",
    value: "-7kg",
    description: "Two plant-based meals reduced your weekly emissions significantly.",
    color: "text-cyan-400",
  },
  {
    icon: Target,
    title: "Next Goal",
    value: "+50 XP",
    description: "Walk tomorrow and unlock a rare butterfly for your ecosystem.",
    color: "text-yellow-300",
  },
];

export default function AICoach() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[5px] text-cyan-400">
            AI Sustainability Coach
          </p>

          <h2 className="mx-auto max-w-4xl text-5xl font-black leading-tight md:text-6xl">
            Your personal
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {" "}climate mentor
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">
            Not another chatbot. A coach that understands your habits,
            predicts your footprint and guides you toward better decisions.
          </p>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">
          {/* Chat */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4 border-b border-white/10 pb-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                <Brain className="text-slate-900" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Verdant AI</h3>
                <p className="text-sm text-emerald-400">● Online</p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="max-w-md rounded-3xl rounded-bl-md bg-emerald-500/10 p-5">
                Good morning 👋 Yesterday&apos;s commute saved{" "}
                <span className="font-bold text-emerald-400">2.8 kg CO₂</span>{" "}
                compared to driving.
              </div>

              <div className="ml-auto max-w-sm rounded-3xl rounded-br-md bg-white/10 p-5">
                What should I improve this week?
              </div>

              <div className="max-w-md rounded-3xl rounded-bl-md bg-cyan-500/10 p-5">
                Your biggest opportunity is food. Swapping one meat meal can
                save more carbon than reducing your commute.
              </div>
            </div>

            <div className="mt-10 flex gap-3">
              <input
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-400"
                placeholder="Ask your AI coach..."
                readOnly
              />

              <Link
                href="/ai-agent"
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 px-6 py-4 font-bold text-slate-900 shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40"
              >
                <Bot size={22} className="transition group-hover:rotate-12" />
                <span className="hidden md:block">Ask AI</span>
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>

          {/* Insights */}
          <div className="space-y-6">
            {insights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5">
                        <Icon size={30} className={item.color} />
                      </div>
                      <div>
                        <p className="text-slate-400">{item.title}</p>
                        <h3 className="mt-2 text-3xl font-black">
                          {item.value}
                        </h3>
                      </div>
                    </div>
                    <Sparkles className="text-cyan-300" />
                  </div>

                  <p className="mt-8 leading-8 text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}

            <motion.div
              whileHover={{ scale: 1.01 }}
              className="rounded-[32px] bg-gradient-to-r from-emerald-400 to-cyan-400 p-[1px]"
            >
              <div className="rounded-[32px] bg-[#081321] p-8">
                <p className="text-sm uppercase tracking-[4px] text-cyan-400">
                  Weekly Mission
                </p>
                <h3 className="mt-5 text-4xl font-black">
                  Zero Emission Friday
                </h3>
                <p className="mt-5 text-lg leading-8 text-slate-400">
                  Complete one day without using a personal vehicle. Unlock
                  100 XP, 2 trees and a rare ecosystem skin.
                </p>

                <button className="group mt-10 flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-semibold text-slate-900">
                  Accept Mission
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}