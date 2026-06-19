"use client";

import { motion } from "framer-motion";
import {
  Sun,
  Coffee,
  Bike,
  Leaf,
  Moon,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const tips = [
  {
    icon: Coffee,
    time: "Morning",
    title: "Carry a Reusable Cup",
    description:
      "Avoid single-use cups and reduce unnecessary waste.",
    impact: "-0.3 kg CO₂",
    color: "from-yellow-400 to-orange-400",
  },
  {
    icon: Bike,
    time: "Afternoon",
    title: "Walk or Cycle",
    description:
      "Replace one short vehicle trip with cycling or walking.",
    impact: "-1.8 kg CO₂",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Moon,
    time: "Evening",
    title: "Switch Off Devices",
    description:
      "Reduce standby energy consumption before sleeping.",
    impact: "-0.6 kg CO₂",
    color: "from-cyan-400 to-blue-500",
  },
];

export default function DailyTips() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

            <Sparkles size={16} />

            Daily AI Habits

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Small actions.

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              Massive impact.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Your AI coach creates personalized habits
            throughout the day to make sustainability effortless.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {tips.map((tip, index) => {

            const Icon = tip.icon;

            return (

              <motion.div

                key={tip.title}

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
                  y: -10,
                  scale: 1.02,
                }}

                className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"

              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${tip.color}`}
                >

                  <Icon
                    size={30}
                    className="text-slate-900"
                  />

                </div>

                <span className="mt-8 inline-block rounded-full bg-white/10 px-4 py-2 text-sm">

                  {tip.time}

                </span>

                <h3 className="mt-6 text-3xl font-black">

                  {tip.title}

                </h3>

                <p className="mt-6 leading-8 text-slate-400">

                  {tip.description}

                </p>

                <div className="mt-10 flex items-center justify-between">

                  <span className="text-2xl font-black text-emerald-400">

                    {tip.impact}

                  </span>

                  <CheckCircle2
                    className="text-emerald-400"
                    size={28}
                  />

                </div>

              </motion.div>

            );

          })}

        </div>

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          className="mt-24 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"

        >

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <Sun
                size={52}
                className="text-yellow-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                Today's Progress

              </h2>

              <p className="mt-8 text-xl leading-10 text-slate-300">

                You completed

                <span className="font-black text-emerald-400">

                  {" "}2 of 3

                </span>

                AI recommendations today.

              </p>

            </div>

            <div>

              <div className="rounded-[32px] border border-white/10 bg-white/5 p-10">

                <h3 className="text-5xl font-black text-emerald-400">

                  68%

                </h3>

                <p className="mt-3 text-slate-400">

                  Daily Sustainability Score

                </p>

                <div className="mt-8 h-4 overflow-hidden rounded-full bg-white/10">

                  <motion.div

                    initial={{
                      width: 0,
                    }}

                    whileInView={{
                      width: "68%",
                    }}

                    transition={{
                      duration: 1.5,
                    }}

                    viewport={{
                      once: true,
                    }}

                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"

                  />

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}