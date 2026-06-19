"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  CheckCircle2,
  Leaf,
  Bike,
  Coffee,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";

const missions = [
  {
    icon: Bike,
    title: "Walk or Cycle",
    xp: "+120 XP",
    carbon: "-0.8 kg CO₂",
    completed: true,
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Coffee,
    title: "Carry Reusable Cup",
    xp: "+80 XP",
    carbon: "-0.2 kg CO₂",
    completed: true,
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: ShoppingBag,
    title: "Skip Plastic Bag",
    xp: "+100 XP",
    carbon: "-0.4 kg CO₂",
    completed: false,
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Leaf,
    title: "Plant Based Meal",
    xp: "+150 XP",
    carbon: "-1.1 kg CO₂",
    completed: false,
    color: "from-green-400 to-emerald-500",
  },
];

export default function DailyMission() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Daily Challenge

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Small actions.

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              Massive impact.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Complete sustainability missions, earn XP,
            level up and watch your virtual ecosystem grow.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">

          {/* Left */}

          <div className="rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                <Trophy
                  size={34}
                  className="text-slate-900"
                />

              </div>

              <div>

                <p className="text-slate-500">

                  Today's Progress

                </p>

                <h3 className="text-4xl font-black">

                  320 / 500 XP

                </h3>

              </div>

            </div>

            <div className="mt-10 h-4 overflow-hidden rounded-full bg-white/10">

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "64%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
              />

            </div>

            <div className="mt-12 rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-8">

              <div className="flex items-center gap-4">

                <Star
                  size={30}
                  className="text-yellow-400"
                />

                <div>

                  <h3 className="text-2xl font-black">

                    Level 12 Explorer

                  </h3>

                  <p className="text-slate-400">

                    Next Badge: Planet Guardian

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div className="space-y-6">

            {missions.map((mission, index) => {

              const Icon = mission.icon;

              return (

                <motion.div
                  key={mission.title}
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
                    scale: 1.02,
                  }}
                  className="rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-5">

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${mission.color}`}
                      >

                        <Icon
                          size={28}
                          className="text-slate-900"
                        />

                      </div>

                      <div>

                        <h3 className="text-xl font-bold">

                          {mission.title}

                        </h3>

                        <p className="text-slate-500">

                          {mission.carbon}

                        </p>

                      </div>

                    </div>

                    {mission.completed ? (

                      <CheckCircle2
                        size={30}
                        className="text-emerald-400"
                      />

                    ) : (

                      <div className="rounded-full border border-white/10 px-5 py-2 text-sm">

                        Pending

                      </div>

                    )}

                  </div>

                  <div className="mt-6 flex items-center justify-between">

                    <span className="font-bold text-cyan-400">

                      {mission.xp}

                    </span>

                    <button className="rounded-full bg-white/10 px-5 py-2 text-sm transition hover:bg-white/20">

                      Complete

                    </button>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

        <motion.div

          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}

          className="mt-24 rounded-[40px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 p-12"
        >

          <div className="flex flex-col items-center text-center">

            <Zap
              size={50}
              className="text-yellow-400"
            />

            <h2 className="mt-8 text-5xl font-black">

              Streak: 24 Days 🔥

            </h2>

            <p className="mt-8 max-w-3xl text-xl leading-10 text-slate-300">

              You've completed sustainability missions
              for 24 consecutive days.

              Keep your streak alive and unlock
              exclusive ecosystem upgrades and AI rewards.

            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}