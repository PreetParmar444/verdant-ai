"use client";

import { motion } from "framer-motion";
import {
  Car,
  Train,
  Beef,
  Salad,
  ShoppingBag,
  PackageCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const comparisons = [
  {
    leftIcon: Car,
    leftTitle: "Drive Alone",
    leftCarbon: "2.4 kg CO₂",

    rightIcon: Train,
    rightTitle: "Take Metro",
    rightCarbon: "0.4 kg CO₂",

    saving: "83% Less Carbon",

    description:
      "One metro ride saves enough emissions to power a laptop for nearly a month.",

    gradient: "from-cyan-400 to-blue-500",
  },

  {
    leftIcon: Beef,
    leftTitle: "Beef Burger",
    leftCarbon: "5.2 kg CO₂",

    rightIcon: Salad,
    rightTitle: "Veg Bowl",
    rightCarbon: "0.8 kg CO₂",

    saving: "85% Less Carbon",

    description:
      "Choosing a plant-based meal once a week creates a surprisingly large yearly impact.",

    gradient: "from-orange-400 to-red-500",
  },

  {
    leftIcon: ShoppingBag,
    leftTitle: "Instant Delivery",
    leftCarbon: "1.7 kg CO₂",

    rightIcon: PackageCheck,
    rightTitle: "Grouped Delivery",
    rightCarbon: "0.5 kg CO₂",

    saving: "70% Less Carbon",

    description:
      "Waiting one extra day allows logistics to optimize routes and reduce emissions.",

    gradient: "from-emerald-400 to-green-500",
  },
];

export default function CarbonComparison() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[5px] text-cyan-400">

            Compare Choices

          </p>

          <h2 className="mt-6 text-5xl md:text-7xl font-black">

            Better choices aren't

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}hard.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Most sustainable decisions don't require sacrifice.

            They simply require awareness.

          </p>

        </div>

        <div className="mt-24 space-y-10">

          {comparisons.map((item, index) => {

            const LeftIcon = item.leftIcon;
            const RightIcon = item.rightIcon;

            return (

              <motion.div
                key={index}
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
                transition={{
                  delay: index * 0.15,
                }}
                className="rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">

                  {/* Left */}

                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}
                    className="rounded-3xl border border-red-400/20 bg-red-500/5 p-8"
                  >

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/20">

                      <LeftIcon size={28} />

                    </div>

                    <h3 className="mt-6 text-3xl font-bold">

                      {item.leftTitle}

                    </h3>

                    <p className="mt-5 text-5xl font-black text-red-300">

                      {item.leftCarbon}

                    </p>

                  </motion.div>

                  {/* Center */}

                  <div className="flex flex-col items-center">

                    <ArrowRight
                      size={42}
                      className="text-cyan-400"
                    />

                    <div
                      className={`mt-6 rounded-full bg-gradient-to-r ${item.gradient} px-6 py-3 text-sm font-bold text-black`}
                    >

                      {item.saving}

                    </div>

                  </div>

                  {/* Right */}

                  <motion.div
                    whileHover={{
                      scale: 1.02,
                    }}
                    className="rounded-3xl border border-emerald-400/20 bg-emerald-500/5 p-8"
                  >

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/20">

                      <RightIcon size={28} />

                    </div>

                    <h3 className="mt-6 text-3xl font-bold">

                      {item.rightTitle}

                    </h3>

                    <p className="mt-5 text-5xl font-black text-emerald-400">

                      {item.rightCarbon}

                    </p>

                  </motion.div>

                </div>

                <div className="mt-8 rounded-3xl bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 p-6">

                  <div className="flex items-start gap-4">

                    <Sparkles className="mt-1 text-emerald-400" />

                    <p className="text-lg leading-8 text-slate-300">

                      {item.description}

                    </p>

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          className="mt-28 text-center"
        >

          <div className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-500/10 px-8 py-4">

            <span className="text-lg font-semibold text-emerald-300">

              💡 Awareness isn't about perfection. It's about making one better
              choice today than yesterday.

            </span>

          </div>

        </motion.div>

      </div>

    </section>
  );
}