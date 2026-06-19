"use client";

import { motion } from "framer-motion";
import {
  Car,
  Beef,
  ShoppingBag,
  Zap,
  ArrowRight,
} from "lucide-react";

const choices = [
  {
    icon: Car,
    title: "Commute",
    action: "Drive Alone",
    impact: "2.4 kg CO₂",
    better: "Metro / Cycle",
    saving: "-1.9 kg",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Beef,
    title: "Lunch",
    action: "Beef Burger",
    impact: "5.1 kg CO₂",
    better: "Veg Bowl",
    saving: "-4.3 kg",
    color: "from-orange-400 to-red-500",
  },
  {
    icon: ShoppingBag,
    title: "Shopping",
    action: "Fast Delivery",
    impact: "1.6 kg CO₂",
    better: "Grouped Delivery",
    saving: "-1.1 kg",
    color: "from-pink-400 to-purple-500",
  },
  {
    icon: Zap,
    title: "Electricity",
    action: "AC at 18°C",
    impact: "3.0 kg CO₂",
    better: "AC at 24°C",
    saving: "-1.5 kg",
    color: "from-emerald-400 to-green-500",
  },
];

export default function DailyChoices() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm uppercase tracking-[5px] font-semibold text-emerald-400">

            Every Decision Matters

          </p>

          <h2 className="mt-6 text-5xl md:text-7xl font-black leading-tight">

            Tiny choices.

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              {" "}Massive impact.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Climate change isn't created by one giant decision.

            It's built from thousands of invisible choices made every day.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">

          {choices.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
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
                transition={{
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-emerald-400/20"
              >

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                  >
                    <Icon
                      size={28}
                      className="text-black"
                    />
                  </div>

                  <span className="rounded-full bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300">

                    {item.impact}

                  </span>

                </div>

                <h3 className="mt-8 text-3xl font-bold">

                  {item.title}

                </h3>

                <div className="mt-8 flex items-center justify-between">

                  <div>

                    <p className="text-sm uppercase tracking-[2px] text-slate-500">

                      Current Choice

                    </p>

                    <p className="mt-2 text-xl font-semibold">

                      {item.action}

                    </p>

                  </div>

                  <ArrowRight className="text-cyan-400" />

                  <div className="text-right">

                    <p className="text-sm uppercase tracking-[2px] text-slate-500">

                      Better Option

                    </p>

                    <p className="mt-2 text-xl font-semibold text-emerald-400">

                      {item.better}

                    </p>

                  </div>

                </div>

                <div className="mt-8 rounded-2xl bg-emerald-500/10 p-5">

                  <p className="text-sm uppercase tracking-[3px] text-emerald-300">

                    Potential Saving

                  </p>

                  <h4 className="mt-2 text-3xl font-black text-emerald-400">

                    {item.saving}

                  </h4>

                </div>

              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mt-24 rounded-[40px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-transparent p-14 backdrop-blur-xl"
        >

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-sm uppercase tracking-[4px] text-cyan-300">

                Imagine This

              </p>

              <h3 className="mt-5 text-5xl font-black leading-tight">

                What if every purchase showed its carbon story?

              </h3>

            </div>

            <div className="flex items-center">

              <p className="text-lg leading-9 text-slate-300">

                Instead of just seeing a price,
                imagine seeing the trees required to absorb
                that carbon or the cleaner alternative sitting
                right beside it.

                Awareness changes decisions instantly.

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}