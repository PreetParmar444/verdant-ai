"use client";

import { motion } from "framer-motion";
import {
  Trees,
  Bird,
  CloudSun,
  Mountain,
  Fish,
  Leaf,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const ecosystem = [
  {
    icon: Trees,
    title: "Forest",
    value: "72%",
    desc: "Growing",
    color: "text-emerald-400",
  },
  {
    icon: Fish,
    title: "River",
    value: "81%",
    desc: "Healthy",
    color: "text-cyan-400",
  },
  {
    icon: Bird,
    title: "Wildlife",
    value: "63%",
    desc: "Returning",
    color: "text-purple-400",
  },
  {
    icon: CloudSun,
    title: "Air Quality",
    value: "92%",
    desc: "Excellent",
    color: "text-yellow-400",
  },
];

export default function VirtualWorld() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Living Ecosystem

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Your actions

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              grow this world.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-slate-400">

            Verdant doesn't reward you with points.

            It rewards you with a living planet that evolves
            every single day based on your real-life choices.

          </p>

        </div>

        {/* Main Card */}

        <div className="mt-24 grid gap-10 lg:grid-cols-[1.5fr_1fr]">

          {/* World */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-transparent p-12"
          >

            <div className="absolute inset-0 opacity-20">

              <div className="absolute left-0 bottom-0 h-40 w-full bg-gradient-to-t from-emerald-500/30 to-transparent" />

            </div>

            {/* Floating sun */}

            <motion.div

              animate={{
                y: [-10, 10, -10],
              }}

              transition={{
                duration: 6,
                repeat: Infinity,
              }}

              className="absolute right-16 top-16"

            >

              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-yellow-300 shadow-[0_0_80px_rgba(255,215,0,.35)]">

                <CloudSun
                  size={42}
                  className="text-orange-500"
                />

              </div>

            </motion.div>

            {/* Mountains */}

            <div className="absolute bottom-0 left-0 flex w-full justify-between px-12">

              <Mountain
                size={180}
                className="text-slate-700/60"
              />

              <Mountain
                size={220}
                className="text-slate-800/70"
              />

              <Mountain
                size={170}
                className="text-slate-700/50"
              />

            </div>

            {/* Trees */}

            <motion.div

              animate={{
                y: [-3, 3, -3],
              }}

              transition={{
                duration: 4,
                repeat: Infinity,
              }}

              className="absolute bottom-20 left-24"

            >

              <Trees
                size={120}
                className="text-emerald-400"
              />

            </motion.div>

            {/* Bird */}

            <motion.div

              animate={{
                x: [-20, 20, -20],
              }}

              transition={{
                duration: 8,
                repeat: Infinity,
              }}

              className="absolute left-1/2 top-40"

            >

              <Bird
                size={42}
                className="text-cyan-300"
              />

            </motion.div>

            {/* River */}

            <div className="absolute bottom-0 left-1/3 h-44 w-20 rounded-t-full bg-gradient-to-t from-cyan-500/70 to-cyan-300/20 blur-sm" />

            <div className="relative flex h-[550px] items-end justify-center">

              <div className="text-center">

                <Sparkles
                  size={48}
                  className="mx-auto text-emerald-400"
                />

                <h3 className="mt-5 text-4xl font-black">

                  Level 12 Ecosystem

                </h3>

                <p className="mt-3 text-slate-300">

                  Cleaner every day

                </p>

              </div>

            </div>

          </motion.div>

          {/* Stats */}

          <div className="space-y-6">

            {ecosystem.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * .1,
                  }}
                  whileHover={{
                    scale: 1.03,
                  }}
                  className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4">

                      <div className="rounded-2xl bg-white/5 p-4">

                        <Icon
                          size={28}
                          className={item.color}
                        />

                      </div>

                      <div>

                        <h4 className="text-xl font-bold">

                          {item.title}

                        </h4>

                        <p className="text-sm text-slate-500">

                          {item.desc}

                        </p>

                      </div>

                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-emerald-400"
                    />

                  </div>

                  <div className="mt-8">

                    <div className="flex justify-between">

                      <span className="text-slate-400">

                        Progress

                      </span>

                      <span className="font-bold text-white">

                        {item.value}

                      </span>

                    </div>

                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">

                      <motion.div
                        initial={{
                          width: 0,
                        }}
                        whileInView={{
                          width: item.value,
                        }}
                        transition={{
                          duration: 1.4,
                        }}
                        viewport={{
                          once: true,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                      />

                    </div>

                  </div>

                </motion.div>

              );

            })}

            <motion.div
              whileHover={{
                scale: 1.03,
              }}
              className="rounded-[30px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-8"
            >

              <Leaf
                size={42}
                className="text-emerald-400"
              />

              <h3 className="mt-5 text-3xl font-black">

                Next Unlock

              </h3>

              <p className="mt-4 leading-8 text-slate-400">

                Complete 2 more sustainable challenges to unlock

                <span className="font-bold text-emerald-400">

                  {" "}Rainforest Expansion

                </span>

                and attract rare wildlife.

              </p>

            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
}