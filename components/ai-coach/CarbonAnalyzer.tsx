"use client";

import { motion } from "framer-motion";
import {
  Calculator,
  Car,
  Utensils,
  Home,
  Plane,
  TrendingDown,
  Sparkles,
  Leaf,
} from "lucide-react";

const footprint = [
  {
    icon: Car,
    title: "Transport",
    value: "42%",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Utensils,
    title: "Food",
    value: "28%",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Home,
    title: "Energy",
    value: "18%",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Plane,
    title: "Travel",
    value: "12%",
    color: "from-purple-400 to-pink-500",
  },
];

export default function CarbonAnalyzer() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-emerald-300">

            <Calculator size={16} />

            AI Carbon Analysis

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Understand your

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              carbon footprint.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            AI breaks down your lifestyle into simple,
            visual insights and identifies the biggest
            opportunities for improvement.

          </p>

        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">

          <motion.div

            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}

            className="rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"

          >

            <h3 className="text-4xl font-black">

              Weekly Analysis

            </h3>

            <div className="mt-10 space-y-8">

              {footprint.map((item) => {

                const Icon = item.icon;

                return (

                  <div key={item.title}>

                    <div className="mb-3 flex items-center justify-between">

                      <div className="flex items-center gap-3">

                        <Icon className="text-emerald-400" size={22} />

                        <span className="font-semibold">

                          {item.title}

                        </span>

                      </div>

                      <span className="font-bold text-cyan-400">

                        {item.value}

                      </span>

                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-white/10">

                      <motion.div

                        initial={{ width: 0 }}
                        whileInView={{ width: item.value }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}

                        className={`h-full rounded-full bg-gradient-to-r ${item.color}`}

                      />

                    </div>

                  </div>

                );

              })}

            </div>

          </motion.div>

          <motion.div

            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}

            className="rounded-[40px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-10"

          >

            <Sparkles className="text-emerald-400" size={52} />

            <h2 className="mt-8 text-5xl font-black">

              AI Insight

            </h2>

            <p className="mt-8 text-xl leading-10 text-slate-300">

              Most of your emissions come from daily
              transportation. Replacing only three car
              trips per week with public transport can
              reduce your monthly footprint by nearly

              <span className="font-black text-emerald-400">

                {" "}21%.

              </span>

            </p>

            <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">

              <div className="flex items-center gap-4">

                <Leaf
                  size={44}
                  className="text-green-400"
                />

                <div>

                  <h3 className="text-4xl font-black text-emerald-400">

                    18.2 kg

                  </h3>

                  <p className="text-slate-400">

                    Potential Weekly Reduction

                  </p>

                </div>

              </div>

            </div>

            <div className="mt-10 flex items-center gap-4 rounded-full bg-white/5 px-6 py-4">

              <TrendingDown className="text-cyan-400" />

              <span className="text-lg font-semibold">

                AI predicts an 18% reduction in just 7 days.

              </span>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}