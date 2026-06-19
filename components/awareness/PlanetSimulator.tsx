"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Train,
  Beef,
  Salad,
  Trash2,
  Recycle,
  Sun,
  Trees,
  CloudSun,
} from "lucide-react";

const scenarios = [
  {
    id: 0,
    title: "Car → Metro",
    before: "Daily Petrol Car",
    after: "Public Transport",
    reduction: "−42%",
    icon1: Car,
    icon2: Train,
    bg: "from-red-500/20 to-orange-500/20",
    message:
      "Traffic reduces, air becomes cleaner and city emissions drop dramatically.",
  },
  {
    id: 1,
    title: "Beef → Plant Meal",
    before: "High Carbon Meal",
    after: "Plant Based",
    reduction: "−65%",
    icon1: Beef,
    icon2: Salad,
    bg: "from-yellow-500/20 to-green-500/20",
    message:
      "Food choices save water, land and significantly reduce greenhouse gases.",
  },
  {
    id: 2,
    title: "Plastic → Reusable",
    before: "Single Use",
    after: "Reusable Products",
    reduction: "−18%",
    icon1: Trash2,
    icon2: Recycle,
    bg: "from-cyan-500/20 to-emerald-500/20",
    message:
      "Cleaner rivers, healthier wildlife and a circular economy begin with one habit.",
  },
];

export default function PlanetSimulator() {
  const [active, setActive] = useState(0);

  const item = scenarios[active];

  const LeftIcon = item.icon1;
  const RightIcon = item.icon2;

  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Interactive Planet

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Change one habit.

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              Watch Earth respond.
            </span>

          </h2>

        </div>

        {/* Buttons */}

        <div className="mt-20 flex flex-wrap justify-center gap-5">

          {scenarios.map((scenario, index) => (

            <button
              key={scenario.id}
              onClick={() => setActive(index)}
              className={`rounded-full px-8 py-4 font-semibold transition duration-300

              ${
                active === index
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900"
                  : "border border-white/10 bg-white/5 text-white hover:border-emerald-400/30"
              }
              `}
            >

              {scenario.title}

            </button>

          ))}

        </div>

        {/* Main */}

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">

          {/* Planet */}

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{
                opacity: 0,
                scale: .8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: .8,
              }}
              transition={{
                duration: .5,
              }}
              className="flex justify-center"
            >

              <div
                className={`relative flex h-[420px] w-[420px] items-center justify-center rounded-full bg-gradient-to-br ${item.bg}`}
              >

                <motion.div

                  animate={{
                    rotate: 360,
                  }}

                  transition={{
                    repeat: Infinity,
                    duration: 40,
                    ease: "linear",
                  }}

                  className="absolute h-full w-full rounded-full border border-emerald-400/20"
                />

                <div className="flex h-[260px] w-[260px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/30 to-cyan-400/30 backdrop-blur-xl">

                  <CloudSun
                    size={130}
                    className="text-emerald-300"
                  />

                </div>

                <motion.div

                  animate={{
                    y: [-8, 8, -8],
                  }}

                  transition={{
                    repeat: Infinity,
                    duration: 4,
                  }}

                  className="absolute left-0 top-16 rounded-full bg-white/10 px-5 py-4 backdrop-blur-xl"
                >

                  <Trees
                    className="text-green-400"
                    size={32}
                  />

                </motion.div>

                <motion.div

                  animate={{
                    y: [8, -8, 8],
                  }}

                  transition={{
                    repeat: Infinity,
                    duration: 5,
                  }}

                  className="absolute bottom-16 right-0 rounded-full bg-white/10 px-5 py-4 backdrop-blur-xl"
                >

                  <Sun
                    className="text-yellow-300"
                    size={32}
                  />

                </motion.div>

              </div>

            </motion.div>

          </AnimatePresence>

          {/* Story */}

          <AnimatePresence mode="wait">

            <motion.div
              key={active}
              initial={{
                opacity: 0,
                x: 60,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -60,
              }}
            >

              <div className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-5">

                    <div className="rounded-2xl bg-red-500/20 p-5">

                      <LeftIcon size={30} />

                    </div>

                    <div>

                      <p className="text-slate-500">

                        Before

                      </p>

                      <h3 className="text-xl font-bold">

                        {item.before}

                      </h3>

                    </div>

                  </div>

                  →

                  <div className="flex items-center gap-5">

                    <div className="rounded-2xl bg-emerald-500/20 p-5">

                      <RightIcon size={30} />

                    </div>

                    <div>

                      <p className="text-slate-500">

                        After

                      </p>

                      <h3 className="text-xl font-bold">

                        {item.after}

                      </h3>

                    </div>

                  </div>

                </div>

                <h2 className="mt-12 text-6xl font-black text-emerald-400">

                  {item.reduction}

                </h2>

                <p className="mt-8 text-xl leading-10 text-slate-300">

                  {item.message}

                </p>

                <div className="mt-10 rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-8">

                  <h3 className="text-2xl font-black">

                    AI Insight
                  </h3>

                  <p className="mt-5 leading-9 text-slate-300">

                    If just

                    <span className="font-bold text-emerald-400">

                      {" "}10,000 people

                    </span>

                    adopted this habit, annual emissions
                    could be reduced by thousands of tonnes,
                    making cleaner air and healthier cities
                    visible within a few years.

                  </p>

                </div>

              </div>

            </motion.div>

          </AnimatePresence>

        </div>

      </div>

    </section>
  );
}