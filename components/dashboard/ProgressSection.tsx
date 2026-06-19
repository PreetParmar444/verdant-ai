"use client";

import { motion } from "framer-motion";
import {
  Target,
  TrendingUp,
  Leaf,
  Award,
  Globe2,
  Sparkles,
} from "lucide-react";

const achievements = [
  {
    title: "Carbon Saved",
    value: "142 kg",
    icon: Leaf,
    color: "from-emerald-400 to-green-500",
  },
  {
    title: "Global Rank",
    value: "Top 8%",
    icon: Globe2,
    color: "from-cyan-400 to-blue-500",
  },
  {
    title: "Achievements",
    value: "27",
    icon: Award,
    color: "from-yellow-400 to-orange-500",
  },
];

export default function ProgressSection() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Progress

          </span>

          <h2 className="mt-8 text-5xl md:text-7xl font-black">

            Your actions are

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              changing a world.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Every decision grows your ecosystem and reduces
            real-world emissions.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {achievements.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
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
                  delay: index * .15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                >

                  <Icon
                    size={30}
                    className="text-slate-900"
                  />

                </div>

                <h3 className="mt-8 text-5xl font-black">

                  {item.value}

                </h3>

                <p className="mt-4 text-lg text-slate-400">

                  {item.title}

                </p>

              </motion.div>

            );

          })}

        </div>

        {/* Roadmap */}

        <motion.div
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
          className="mt-20 rounded-[40px] border border-white/10 bg-white/5 p-12 backdrop-blur-xl"
        >

          <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">

            <div>

              <Target
                className="text-emerald-400"
                size={45}
              />

              <h3 className="mt-6 text-4xl font-black">

                2025 Sustainability Goal

              </h3>

              <p className="mt-6 max-w-xl text-lg leading-9 text-slate-400">

                Reduce your yearly carbon footprint
                by 30% and restore your virtual planet
                into a thriving ecosystem.

              </p>

            </div>

            <div className="flex items-center">

              <div className="relative h-56 w-56">

                <svg
                  viewBox="0 0 200 200"
                  className="h-full w-full -rotate-90"
                >

                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    stroke="#1e293b"
                    strokeWidth="14"
                    fill="none"
                  />

                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    stroke="url(#gradient)"
                    strokeWidth="14"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="503"
                    initial={{
                      strokeDashoffset: 503,
                    }}
                    whileInView={{
                      strokeDashoffset: 151,
                    }}
                    transition={{
                      duration: 2,
                    }}
                  />

                  <defs>

                    <linearGradient
                      id="gradient"
                    >
                      <stop stopColor="#10b981" />
                      <stop
                        offset="1"
                        stopColor="#22d3ee"
                      />
                    </linearGradient>

                  </defs>

                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">

                  <TrendingUp
                    className="text-emerald-400"
                    size={26}
                  />

                  <h3 className="mt-2 text-5xl font-black">

                    70%

                  </h3>

                  <p className="text-slate-500">

                    Completed

                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="mt-12 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-8">

            <div className="flex items-center gap-4">

              <Sparkles
                className="text-yellow-400"
                size={30}
              />

              <p className="text-xl leading-9 text-slate-300">

                Continue your current streak and you'll save

                <span className="font-bold text-emerald-400">

                  {" "}245 kg CO₂

                </span>

                by the end of the year —
                equivalent to planting

                <span className="font-bold text-cyan-400">

                  {" "}11 mature trees.

                </span>

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}