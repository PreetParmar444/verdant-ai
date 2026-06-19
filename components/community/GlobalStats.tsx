"use client";

import { motion } from "framer-motion";
import {
  Users,
  Globe2,
  TreePine,
  Award,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "25,481",
    label: "Active Members",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: TreePine,
    value: "182,940",
    label: "Virtual Trees Grown",
    color: "from-green-400 to-cyan-400",
  },
  {
    icon: Globe2,
    value: "852 T",
    label: "CO₂ Awareness Created",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Award,
    value: "1,420",
    label: "Challenges Completed Today",
    color: "from-yellow-400 to-orange-500",
  },
];

export default function GlobalStats() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

            Live Community

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Together we create

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              measurable impact.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Thousands of people making better choices
            every single day.

          </p>

        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
                viewport={{ once: true }}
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
                    size={30}
                    className="text-slate-900"
                  />

                </div>

                <h3 className="mt-8 text-5xl font-black">

                  {item.value}

                </h3>

                <p className="mt-4 text-slate-400">

                  {item.label}

                </p>

              </motion.div>

            );

          })}

        </div>

        <motion.div

          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}

          className="mt-20 rounded-[36px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-10"

        >

          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div>

              <h3 className="text-4xl font-black">

                Community Growth

              </h3>

              <p className="mt-4 text-slate-400">

                More people are joining every hour.

              </p>

            </div>

            <div className="flex items-center gap-5 rounded-full bg-white/5 px-8 py-5">

              <TrendingUp
                size={42}
                className="text-emerald-400"
              />

              <div>

                <h2 className="text-5xl font-black text-emerald-400">

                  +18%

                </h2>

                <p className="text-slate-400">

                  This Month

                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}