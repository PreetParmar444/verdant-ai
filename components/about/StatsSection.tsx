"use client";

import { motion } from "framer-motion";
import {
  Trees,
  Users,
  Globe2,
  Sparkles,
  Leaf,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "12,480+",
    label: "Active Climate Citizens",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Trees,
    value: "48,200",
    label: "Virtual Trees Grown",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Globe2,
    value: "58",
    label: "Cities Connected",
    color: "from-purple-400 to-indigo-500",
  },
  {
    icon: TrendingUp,
    value: "23%",
    label: "Average Footprint Reduction",
    color: "from-yellow-400 to-orange-500",
  },
];

const principles = [
  {
    title: "Stories over Numbers",
    text: "People remember experiences, not statistics.",
  },
  {
    title: "Small Habits Matter",
    text: "Tiny daily improvements create lifelong sustainable behavior.",
  },
  {
    title: "Communities Win",
    text: "People stay accountable when they grow together.",
  },
];

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[#050b18] py-32">

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[5px] text-emerald-400">

            Growing Every Day

          </p>

          <h2 className="mt-6 text-5xl font-black md:text-6xl">

            Real people.

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}Real impact.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Verdant isn't measuring carbon.

            It's building awareness that naturally creates
            sustainable behavior.

          </p>

        </div>

        {/* Stats */}

        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.label}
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
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                >

                  <Icon
                    size={28}
                    className="text-black"
                  />

                </div>

                <h3 className="mt-8 text-5xl font-black">

                  {item.value}

                </h3>

                <p className="mt-3 text-slate-400 leading-7">

                  {item.label}

                </p>

              </motion.div>

            );

          })}

        </div>

        {/* Vision */}

        <motion.div
          initial={{
            opacity: 0,
            scale: .97,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .7,
          }}
          className="mt-28 rounded-[40px] border border-white/10 bg-gradient-to-br from-white/5 to-white/10 p-14 backdrop-blur-xl"
        >

          <div className="grid gap-14 lg:grid-cols-2">

            <div>

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                <Leaf
                  size={36}
                  className="text-black"
                />

              </div>

              <h3 className="mt-8 text-5xl font-black leading-tight">

                We believe awareness is the most scalable climate technology.

              </h3>

              <p className="mt-8 text-lg leading-9 text-slate-400">

                Technology alone cannot solve climate change.

                But technology that changes everyday human behavior
                can create an exponential positive impact.

              </p>

            </div>

            <div className="space-y-8">

              {principles.map((item) => (

                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8"
                >

                  <div className="flex items-center gap-3">

                    <Sparkles
                      size={18}
                      className="text-emerald-400"
                    />

                    <h4 className="text-2xl font-bold">

                      {item.title}

                    </h4>

                  </div>

                  <p className="mt-5 text-lg leading-8 text-slate-400">

                    {item.text}

                  </p>

                </div>

              ))}

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}