"use client";

import { motion } from "framer-motion";
import {
  Bike,
  Leaf,
  Zap,
  Droplets,
  ArrowRight,
  Sparkles,
  TrendingDown,
} from "lucide-react";

const recommendations = [
  {
    icon: Bike,
    title: "Use Public Transport",
    saving: "-2.4 kg CO₂ / day",
    impact: "High Impact",
    color: "from-emerald-400 to-green-500",
    description:
      "Replacing one daily car trip with public transport significantly reduces emissions.",
  },
  {
    icon: Leaf,
    title: "Plant-Based Lunch",
    saving: "-1.6 kg CO₂ / meal",
    impact: "Medium Impact",
    color: "from-green-400 to-cyan-400",
    description:
      "Switch one meat-based meal to a plant-based alternative every day.",
  },
  {
    icon: Zap,
    title: "Reduce Energy Usage",
    saving: "-0.9 kg CO₂ / day",
    impact: "Easy Win",
    color: "from-yellow-400 to-orange-500",
    description:
      "Turn off unnecessary lights and unplug unused electronics.",
  },
  {
    icon: Droplets,
    title: "Save Water",
    saving: "-0.5 kg CO₂ / day",
    impact: "Daily Habit",
    color: "from-cyan-400 to-blue-500",
    description:
      "Shorter showers and efficient water usage reduce energy demand.",
  },
];

export default function AIRecommendations() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

            <Sparkles size={16} />

            Personalized AI Suggestions

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            AI generated

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              action plan.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Based on your lifestyle, AI recommends
            simple habits that create meaningful
            environmental impact.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">

          {recommendations.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div

                key={item.title}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: index * 0.12,
                }}

                viewport={{
                  once: true,
                }}

                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}

                className="rounded-[34px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"

              >

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                  >

                    <Icon
                      size={30}
                      className="text-slate-900"
                    />

                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300">

                    {item.impact}

                  </span>

                </div>

                <h3 className="mt-8 text-3xl font-black">

                  {item.title}

                </h3>

                <p className="mt-6 leading-8 text-slate-400">

                  {item.description}

                </p>

                <div className="mt-10 flex items-center justify-between">

                  <div>

                    <p className="text-sm text-slate-500">

                      Potential Saving

                    </p>

                    <h3 className="mt-2 text-2xl font-black text-emerald-400">

                      {item.saving}

                    </h3>

                  </div>

                  <button className="group flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 transition hover:bg-white/20">

                    Apply

                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />

                  </button>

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

              <TrendingDown
                size={52}
                className="text-emerald-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                Weekly AI Prediction

              </h2>

              <p className="mt-8 text-xl leading-10 text-slate-300">

                Following these recommendations could
                reduce your weekly carbon footprint by

                <span className="font-black text-emerald-400">

                  {" "}18%.

                </span>

              </p>

            </div>

            <div>

              <div className="rounded-[30px] border border-white/10 bg-white/5 p-10">

                <h3 className="text-4xl font-black">

                  12.8 kg

                </h3>

                <p className="mt-3 text-slate-400">

                  Estimated Weekly CO₂ Reduction

                </p>

                <div className="mt-8 h-4 overflow-hidden rounded-full bg-white/10">

                  <motion.div

                    initial={{
                      width: 0,
                    }}

                    whileInView={{
                      width: "78%",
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