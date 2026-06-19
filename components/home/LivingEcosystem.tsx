"use client";

import { motion } from "framer-motion";
import {
  Trees,
  Trophy,
  Leaf,
  Users,
  ArrowRight,
} from "lucide-react";

import EcosystemScene from "./EcosystemScene";

const stats = [
  {
    title: "Forest Health",
    value: "82%",
    icon: Leaf,
    color: "text-emerald-400",
  },
  {
    title: "Trees Grown",
    value: "184",
    icon: Trees,
    color: "text-green-400",
  },
  {
    title: "Community XP",
    value: "12.4K",
    icon: Users,
    color: "text-cyan-400",
  },
  {
    title: "Achievements",
    value: "24",
    icon: Trophy,
    color: "text-yellow-300",
  },
];

export default function LivingEcosystem() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">

      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="mb-4 text-sm font-semibold uppercase tracking-[5px] text-emerald-400">

            Living Ecosystem

          </p>

          <h2 className="mx-auto max-w-4xl text-5xl font-black leading-tight md:text-6xl">

            Your habits don't fill a chart.

            <br />

            They

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}grow a world.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Every sustainable action plants trees,
            restores rivers and attracts wildlife.
            Watch your digital ecosystem evolve
            as your real-life choices improve.

          </p>

        </motion.div>

        <div className="mt-24">

          <EcosystemScene />

        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {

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
                  delay: index * .1,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5">

                  <Icon
                    size={30}
                    className={item.color}
                  />

                </div>

                <h3 className="mt-8 text-4xl font-black">

                  {item.value}

                </h3>

                <p className="mt-2 text-slate-400">

                  {item.title}

                </p>

              </motion.div>

            );

          })}

        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">

          <motion.div
            whileHover={{
              scale: 1.01,
            }}
            className="rounded-[32px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-10 backdrop-blur-xl"
          >

            <p className="text-sm uppercase tracking-[4px] text-emerald-400">

              Daily Mission

            </p>

            <h3 className="mt-6 text-4xl font-black">

              Walk instead of drive.

            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-300">

              Replace one short commute with walking or cycling.

              Your ecosystem immediately grows one tree and unlocks
              a rare butterfly.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <div className="rounded-full bg-emerald-400/20 px-5 py-3">

                🌳 +1 Tree

              </div>

              <div className="rounded-full bg-cyan-400/20 px-5 py-3">

                🦋 +2 Butterflies

              </div>

              <div className="rounded-full bg-yellow-300/20 px-5 py-3">

                ⭐ +50 XP

              </div>

            </div>

          </motion.div>

          <motion.div
            whileHover={{
              scale: 1.01,
            }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >

            <p className="text-sm uppercase tracking-[4px] text-cyan-400">

              Community Challenge

            </p>

            <h3 className="mt-6 text-4xl font-black">

              Plant 10,000 Trees Together

            </h3>

            <div className="mt-10 h-4 overflow-hidden rounded-full bg-white/10">

              <motion.div
                initial={{
                  width: 0,
                }}
                whileInView={{
                  width: "72%",
                }}
                transition={{
                  duration: 1.5,
                }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
              />

            </div>

            <div className="mt-5 flex justify-between text-slate-400">

              <span>

                7,243 / 10,000

              </span>

              <span>

                72%

              </span>

            </div>

            <button className="group mt-12 flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-semibold text-slate-900 transition hover:scale-105">

              Join Challenge

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />

            </button>

          </motion.div>

        </div>

      </div>

    </section>
  );
}