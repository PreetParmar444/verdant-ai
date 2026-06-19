"use client";

import { motion } from "framer-motion";
import {
  Bot,
  User,
  Sparkles,
  Leaf,
  ArrowRight,
} from "lucide-react";

const conversation = [
  {
    type: "user",
    message: "How can I reduce my carbon footprint this week?",
  },
  {
    type: "ai",
    message:
      "Based on your habits, using public transport twice and replacing two meat meals could save approximately 6.2 kg CO₂.",
  },
  {
    type: "user",
    message: "Show me the impact visually.",
  },
  {
    type: "ai",
    message:
      "That equals planting one tree for nearly 100 days and avoiding 35 km of petrol driving.",
  },
];

export default function ChatPreview() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">

            <Sparkles size={16} />

            AI Conversation

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Talk naturally.

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              Learn visually.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Ask questions and receive personalized,
            story-driven sustainability insights.

          </p>

        </div>

        <div className="mx-auto mt-24 max-w-5xl rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

          {conversation.map((item, index) => (

            <motion.div

              key={index}

              initial={{
                opacity: 0,
                x: item.type === "ai" ? -30 : 30,
              }}

              whileInView={{
                opacity: 1,
                x: 0,
              }}

              transition={{
                delay: index * 0.2,
              }}

              viewport={{
                once: true,
              }}

              className={`mb-8 flex ${
                item.type === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}

            >

              <div
                className={`max-w-2xl rounded-[28px] p-6

                ${
                  item.type === "ai"
                    ? "bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20"
                    : "bg-white/10 border border-white/10"
                }

                `}
              >

                <div className="mb-4 flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400">

                    {item.type === "ai" ? (

                      <Bot
                        size={18}
                        className="text-slate-900"
                      />

                    ) : (

                      <User
                        size={18}
                        className="text-slate-900"
                      />

                    )}

                  </div>

                  <span className="font-semibold">

                    {item.type === "ai"
                      ? "Verdant AI"
                      : "You"}

                  </span>

                </div>

                <p className="text-lg leading-9 text-slate-300">

                  {item.message}

                </p>

              </div>

            </motion.div>

          ))}

          <div className="mt-10 flex justify-center">

            <button className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-bold text-slate-900 transition hover:scale-105">

              Start AI Conversation

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />

            </button>

          </div>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 text-center">

            <Leaf
              size={40}
              className="mx-auto text-emerald-400"
            />

            <h3 className="mt-6 text-4xl font-black">

              24/7

            </h3>

            <p className="mt-3 text-slate-400">

              AI Climate Coach

            </p>

          </div>

          <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 text-center">

            <Bot
              size={40}
              className="mx-auto text-cyan-400"
            />

            <h3 className="mt-6 text-4xl font-black">

              100+

            </h3>

            <p className="mt-3 text-slate-400">

              Personalized Tips

            </p>

          </div>

          <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 text-center">

            <Sparkles
              size={40}
              className="mx-auto text-yellow-400"
            />

            <h3 className="mt-6 text-4xl font-black">

              AI

            </h3>

            <p className="mt-3 text-slate-400">

              Story Generation

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}