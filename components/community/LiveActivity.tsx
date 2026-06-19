"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Bike,
  Recycle,
  TreePine,
  Leaf,
  Trophy,
  Flame,
  Sparkles,
} from "lucide-react";

const activities = [
  {
    name: "Emma Green",
    action: "completed Cycle to Work",
    time: "2 min ago",
    xp: "+250 XP",
    icon: Bike,
    color: "from-emerald-400 to-green-500",
  },
  {
    name: "Rahul Patel",
    action: "finished Zero Plastic Day",
    time: "5 min ago",
    xp: "+180 XP",
    icon: Recycle,
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Sophia Earth",
    action: "planted a virtual tree",
    time: "8 min ago",
    xp: "+120 XP",
    icon: TreePine,
    color: "from-green-400 to-emerald-500",
  },
  {
    name: "Alex Woods",
    action: "maintained 100 day streak",
    time: "12 min ago",
    xp: "+500 XP",
    icon: Flame,
    color: "from-orange-400 to-red-500",
  },
  {
    name: "You",
    action: "completed Daily Mission",
    time: "Just now",
    xp: "+150 XP",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500",
    highlight: true,
  },
];

export default function LiveActivity() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-6 py-2 text-sm font-semibold text-emerald-300">

            <Activity size={16} />

            Live Community Feed

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Sustainability

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              happening now.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Watch thousands of people taking climate
            positive actions in real time.

          </p>

        </div>

        <div className="mx-auto mt-24 max-w-5xl space-y-6">

          {activities.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div

                key={index}

                initial={{
                  opacity: 0,
                  x: -50,
                }}

                whileInView={{
                  opacity: 1,
                  x: 0,
                }}

                transition={{
                  delay: index * 0.1,
                }}

                viewport={{
                  once: true,
                }}

                whileHover={{
                  scale: 1.02,
                }}

                className={`rounded-[32px] border p-7 backdrop-blur-xl transition

                ${
                  item.highlight
                    ? "border-emerald-400/40 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10"
                    : "border-white/10 bg-white/5"
                }

                `}
              >

                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

                  <div className="flex items-center gap-5">

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                    >

                      <Icon
                        size={30}
                        className="text-slate-900"
                      />

                    </div>

                    <div>

                      <h3 className="text-2xl font-bold">

                        {item.name}

                      </h3>

                      <p className="mt-2 text-slate-400">

                        {item.action}

                      </p>

                    </div>

                  </div>

                  <div className="text-center">

                    <p className="text-sm text-slate-500">

                      {item.time}

                    </p>

                    <h3 className="mt-2 text-2xl font-black text-emerald-400">

                      {item.xp}

                    </h3>

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

        <motion.div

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

          className="mt-24 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"

        >

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <Sparkles
                size={52}
                className="text-emerald-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                Every action

                <br />

                inspires another.

              </h2>

              <p className="mt-8 text-xl leading-10 text-slate-300">

                Community activity creates momentum.
                Seeing others make sustainable choices
                encourages even more positive behavior.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">

                <Leaf
                  size={42}
                  className="mx-auto text-green-400"
                />

                <h3 className="mt-6 text-4xl font-black">

                  8,942

                </h3>

                <p className="mt-2 text-slate-400">

                  Actions Today

                </p>

              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">

                <Flame
                  size={42}
                  className="mx-auto text-orange-400"
                />

                <h3 className="mt-6 text-4xl font-black">

                  2,148

                </h3>

                <p className="mt-2 text-slate-400">

                  Active Streaks

                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}