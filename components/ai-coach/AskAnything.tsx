"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Send,
  MessageCircle,
  Leaf,
  Brain,
  Globe2,
  ArrowUpRight,
} from "lucide-react";

const prompts = [
  "How can I reduce my carbon footprint this week?",
  "Create a sustainable meal plan for me.",
  "Explain climate change like I'm 10 years old.",
  "Compare electric vehicles with petrol cars.",
  "Give me a 30-day eco challenge.",
  "Calculate my daily carbon impact.",
];

export default function AskAnything() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">

            <Sparkles size={16} />

            AI Assistant

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Ask

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              {" "}Anything.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Your personal climate coach is always ready
            to answer questions and guide sustainable decisions.

          </p>

        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">

          {/* AI Chat */}

          <motion.div

            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}

            className="rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"

          >

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                <Bot
                  size={28}
                  className="text-slate-900"
                />

              </div>

              <div>

                <h3 className="text-3xl font-black">

                  Verdant AI

                </h3>

                <p className="text-emerald-400">

                  Online • Ready to Help

                </p>

              </div>

            </div>

            <div className="mt-10 space-y-5">

              <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-6">

                <p className="leading-8 text-slate-200">

                  🌱 Hello! I'm your AI sustainability coach.

                  Ask me anything about climate,
                  carbon footprint or eco-friendly living.

                </p>

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

                <p className="leading-8 text-slate-300">

                  "How can I reduce my emissions during college?"

                </p>

              </div>

            </div>

            <div className="mt-10 flex gap-4">

              <input
                placeholder="Ask Verdant AI..."
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-4 outline-none placeholder:text-slate-500 focus:border-emerald-400"
              />

              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400">

                <Send
                  size={20}
                  className="text-slate-900"
                />

              </button>

            </div>

          </motion.div>

          {/* Suggestions */}

          <motion.div

            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}

            className="space-y-6"

          >

            {prompts.map((prompt, index) => (

              <motion.div

                key={prompt}

                whileHover={{
                  scale: 1.02,
                }}

                transition={{
                  delay: index * 0.05,
                }}

                className="rounded-[30px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"

              >

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-4">

                    {index % 3 === 0 && (
                      <Leaf className="text-emerald-400" />
                    )}

                    {index % 3 === 1 && (
                      <Brain className="text-cyan-400" />
                    )}

                    {index % 3 === 2 && (
                      <Globe2 className="text-green-400" />
                    )}

                    <span className="text-lg font-medium">

                      {prompt}

                    </span>

                  </div>

                  <ArrowUpRight className="text-slate-500" />

                </div>

              </motion.div>

            ))}

            <div className="rounded-[34px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 p-8">

              <div className="flex items-center gap-4">

                <MessageCircle
                  size={42}
                  className="text-cyan-400"
                />

                <div>

                  <h3 className="text-4xl font-black">

                    50K+

                  </h3>

                  <p className="text-slate-400">

                    Questions answered by AI

                  </p>

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}