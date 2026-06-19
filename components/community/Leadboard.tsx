"use client";
import { useState } from "react";
import ProfileModal from "./ProfileModal";
import { motion } from "framer-motion";
import {
  Crown,
  Medal,
  Trophy,
  Flame,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

const leaders = [
  {
    rank: 1,
    name: "Emma Green",
    xp: "18,420 XP",
    streak: "126 Days",
    badge: "Planet Guardian",
    carbon: "8.4 Tonnes",
    avatar: "👑",
    icon: Crown,
    color: "from-yellow-400 to-orange-400",
  },
  {
    rank: 2,
    name: "Alex Woods",
    xp: "17,860 XP",
    streak: "104 Days",
    carbon: "7.9 Tonnes",
    badge: "Eco Champion",
    avatar: "🏆",
    icon: Trophy,
    color: "from-slate-300 to-slate-500",
  },
  {
    rank: 3,
    name: "Sophia Earth",
    xp: "16,920 XP",
    streak: "91 Days",
    carbon: "7.1 Tonnes",
    badge: "Green Hero",
    avatar: "🌍",
    icon: Medal,
    color: "from-orange-500 to-yellow-600",
  },
  {
    rank: 14,
    name: "You",
    xp: "8,240 XP",
    streak: "24 Days",
    carbon: "3.2 Tonnes",
    badge: "Climate Explorer",
    avatar: "🌱",
    icon: Leaf,
    color: "from-emerald-400 to-cyan-400",
    highlight: true,
  },
];
export default function Leaderboard() {
 interface LeaderProfile {
  rank: number;
  name: string;
  xp: string;
  streak: string;
  carbon: string;
  badge: string;
  avatar: string;
  color: string;
  icon: any;
  highlight?: boolean;
}

const [selectedProfile, setSelectedProfile] =
  useState<LeaderProfile | null>(null);
  return (
    
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Eco Leaderboard

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Friendly competition.

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              Global impact.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Every sustainable action earns experience,
            builds streaks and inspires the community.

          </p>

        </div>

        <div className="mt-24 space-y-8">

          {leaders.map((user, index) => {

            const Icon = user.icon;

            return (

              <motion.div

                key={user.name}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay: index * 0.15,
                }}

                viewport={{
                  once: true,
                }}

                whileHover={{
                  scale: 1.02,
                }}

                className={`rounded-[34px] border p-8 backdrop-blur-xl transition

                ${
                  user.highlight
                    ? "border-emerald-400/40 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10"
                    : "border-white/10 bg-white/5"
                }

                `}
              >

                <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

                  <div className="flex items-center gap-6">

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${user.color}`}
                    >

                      <Icon
                        size={30}
                        className="text-slate-900"
                      />

                    </div>

                    <div>

                      <div className="flex items-center gap-3">

                        <h3 className="text-3xl font-black">

                          #{user.rank}

                        </h3>

                        <span className="text-2xl font-bold">

                          {user.name}

                        </span>

                      </div>

                      <p className="mt-2 text-slate-400">

                        {user.badge}

                      </p>

                    </div>

                  </div>

                  <div className="flex flex-wrap gap-8">

                    <div>

                      <p className="text-slate-500">

                        Experience

                      </p>

                      <h3 className="mt-2 text-2xl font-black text-cyan-400">

                        {user.xp}

                      </h3>

                    </div>

                    <div>

                      <p className="text-slate-500">

                        Streak

                      </p>

                      <div className="mt-2 flex items-center gap-2">

                        <Flame
                          size={20}
                          className="text-orange-400"
                        />

                        <span className="text-2xl font-black">

                          {user.streak}

                        </span>

                      </div>

                    </div>

                    <button
  onClick={() => setSelectedProfile(user)}
  className="flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 transition hover:bg-white/20 hover:scale-105"
>

  View Profile

  <ArrowUpRight size={18} />

</button>

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

        <motion.div

          initial={{
            opacity: 0,
          }}

          whileInView={{
            opacity: 1,
          }}

          viewport={{
            once: true,
          }}

          className="mt-20 rounded-[36px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 p-10"

        >

          <div className="grid gap-8 text-center md:grid-cols-3">

            <div>

              <h3 className="text-5xl font-black text-emerald-400">

                #14

              </h3>

              <p className="mt-3 text-slate-400">

                Current Global Rank

              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black text-cyan-400">

                +420

              </h3>

              <p className="mt-3 text-slate-400">

                XP This Week

              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black text-yellow-400">

                Top 5%

              </h3>

              <p className="mt-3 text-slate-400">

                Community Position

              </p>

            </div>

          </div>

        </motion.div>

      </div>
<ProfileModal
  open={selectedProfile !== null}
  onClose={() => setSelectedProfile(null)}
  profile={{
    name: selectedProfile?.name || "",
    role: selectedProfile?.badge || "",
    xp: selectedProfile?.xp || "",
    streak: selectedProfile?.streak || "",
    carbon: selectedProfile?.carbon || "",
    avatar: selectedProfile?.avatar || "🌱",
  }}
/>
    </section>
  );
}