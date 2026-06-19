"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Users,
  Trees,
  Globe2,
  Flame,
  ArrowRight,
} from "lucide-react";

const leaderboard = [
  {
    rank: 1,
    name: "Green Titans",
    members: 124,
    score: "24,820",
    badge: "🌳",
  },
  {
    rank: 2,
    name: "Eco Warriors",
    members: 98,
    score: "22,510",
    badge: "🌎",
  },
  {
    rank: 3,
    name: "Carbon Ninjas",
    members: 76,
    score: "20,940",
    badge: "⚡",
  },
  {
    rank: 4,
    name: "You & Friends",
    members: 18,
    score: "18,720",
    badge: "💚",
  },
];

const stats = [
  {
    icon: Trees,
    value: "42K+",
    label: "Virtual Trees",
    color: "text-emerald-400",
  },
  {
    icon: Users,
    value: "12K+",
    label: "Active Players",
    color: "text-cyan-400",
  },
  {
    icon: Globe2,
    value: "58",
    label: "Cities",
    color: "text-sky-400",
  },
  {
    icon: Flame,
    value: "95 Days",
    label: "Longest Streak",
    color: "text-orange-300",
  },
];

export default function CommunityImpact() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[5px] text-emerald-400">

            Community Impact

          </p>

          <h2 className="mx-auto max-w-5xl text-5xl font-black leading-tight md:text-6xl">

            Climate action becomes

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}unstoppable

            </span>

            together.

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Challenge friends, colleges and companies.
            Build forests together and compete to create
            the greenest community.

          </p>

        </div>

        {/* Stats */}

        <div className="mt-24 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.label}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <Icon
                  size={34}
                  className={item.color}
                />

                <h3 className="mt-8 text-4xl font-black">

                  {item.value}

                </h3>

                <p className="mt-3 text-slate-400">

                  {item.label}

                </p>

              </motion.div>

            );

          })}

        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">

          {/* Leaderboard */}

          <motion.div
            whileHover={{
              scale: 1.01,
            }}
            className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >

            <div className="flex items-center gap-4">

              <Trophy className="text-yellow-300" />

              <h3 className="text-3xl font-black">

                Live Leaderboard

              </h3>

            </div>

            <div className="mt-10 space-y-5">

              {leaderboard.map((team) => (

                <motion.div
                  key={team.rank}
                  whileHover={{
                    x: 8,
                  }}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-5"
                >

                  <div className="flex items-center gap-5">

                    <div className="text-3xl">

                      {team.badge}

                    </div>

                    <div>

                      <h4 className="font-bold">

                        #{team.rank} {team.name}

                      </h4>

                      <p className="text-sm text-slate-400">

                        {team.members} members

                      </p>

                    </div>

                  </div>

                  <div className="text-right">

                    <h4 className="text-xl font-black text-emerald-400">

                      {team.score}

                    </h4>

                    <p className="text-xs text-slate-500">

                      Green XP

                    </p>

                  </div>

                </motion.div>

              ))}

            </div>

          </motion.div>

          {/* Community Mission */}

          <motion.div
            whileHover={{
              scale: 1.01,
            }}
            className="rounded-[36px] bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-10 backdrop-blur-xl border border-emerald-500/20"
          >

            <p className="text-sm uppercase tracking-[4px] text-cyan-400">

              Global Mission

            </p>

            <h3 className="mt-6 text-5xl font-black leading-tight">

              Plant

              <span className="text-emerald-400">

                {" "}100,000 Trees

              </span>

            </h3>

            <p className="mt-8 text-lg leading-8 text-slate-300">

              Every sustainable action contributes
              toward a shared digital forest that
              everyone grows together.

            </p>

            <div className="mt-10">

              <div className="h-4 overflow-hidden rounded-full bg-white/10">

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  whileInView={{
                    width: "68%",
                  }}
                  transition={{
                    duration: 1.6,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                />

              </div>

              <div className="mt-4 flex justify-between text-slate-400">

                <span>

                  68,420 planted

                </span>

                <span>

                  68%

                </span>

              </div>

            </div>

            <button className="group mt-12 flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-semibold text-slate-900 transition hover:scale-105">

              Join Community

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