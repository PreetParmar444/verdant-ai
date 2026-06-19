"use client";

import { motion } from "framer-motion";
import {
  User,
  Building2,
  Flag,
  Globe2,
  TrendingDown,
  Leaf,
} from "lucide-react";

const comparison = [
  {
    icon: User,
    title: "You",
    value: "5.4 kg",
    progress: 32,
    color: "from-emerald-400 to-green-500",
    description: "Today's footprint",
  },
  {
    icon: Building2,
    title: "Ahmedabad Average",
    value: "7.9 kg",
    progress: 54,
    color: "from-cyan-400 to-blue-500",
    description: "Daily average",
  },
  {
    icon: Flag,
    title: "India Average",
    value: "8.8 kg",
    progress: 63,
    color: "from-yellow-400 to-orange-500",
    description: "Per person",
  },
  {
    icon: Globe2,
    title: "Planet Target",
    value: "2.7 kg",
    progress: 18,
    color: "from-purple-400 to-pink-500",
    description: "Sustainable limit",
  },
];

export default function CompareImpact() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

            Compare Your Impact

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            One person.

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              Four perspectives.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Numbers become meaningful only when they
            have context.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-4">

          {comparison.map((item, index) => {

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
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="rounded-[34px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                >

                  <Icon
                    size={30}
                    className="text-slate-900"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-black">

                  {item.title}

                </h3>

                <p className="mt-2 text-slate-500">

                  {item.description}

                </p>

                <h2 className="mt-8 text-5xl font-black text-white">

                  {item.value}

                </h2>

                <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">

                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    whileInView={{
                      width: `${item.progress}%`,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 1.2,
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                  />

                </div>

              </motion.div>

            );

          })}

        </div>

        {/* Story Card */}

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
          className="mt-24 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-14"
        >

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <Leaf
                size={52}
                className="text-emerald-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                You're already

                <br />

                ahead.

              </h2>

              <p className="mt-8 text-xl leading-10 text-slate-300">

                Your daily footprint is

                <span className="font-black text-emerald-400">

                  {" "}32% lower

                </span>

                than your city average.

                Small choices are already creating
                measurable impact.

              </p>

            </div>

            <div>

              <div className="rounded-[34px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

                <div className="flex items-center gap-4">

                  <TrendingDown
                    className="text-emerald-400"
                    size={38}
                  />

                  <div>

                    <h3 className="text-4xl font-black">

                      912 kg

                    </h3>

                    <p className="text-slate-500">

                      CO₂ saved annually

                    </p>

                  </div>

                </div>

                <div className="mt-10 h-4 overflow-hidden rounded-full bg-white/10">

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

                <p className="mt-8 text-lg leading-8 text-slate-400">

                  If 100,000 people matched your current
                  lifestyle, the city would avoid nearly

                  <span className="font-bold text-cyan-400">

                    {" "}91 million kg CO₂

                  </span>

                  every year.

                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}