"use client";

import { motion } from "framer-motion";
import {
  Bike,
  Leaf,
  Recycle,
  Trophy,
  Flame,
  ArrowRight,
  Check,
} from "lucide-react";
import { useEffect, useState } from "react";
import useCommunity from "@/hooks/useCommunity";

const challenges = [
  {
    id: "cycle",
    title: "Cycle to Work",
    description:
      "Replace one car trip with cycling or walking this week.",
    reward: "+250 XP",
    rewardValue: 250,
    participants: 8420,
    icon: Bike,
    color: "from-emerald-400 to-green-500",
  },
  {
    id: "plant",
    title: "Plant Based Week",
    description:
      "Choose plant-based meals for seven consecutive days.",
    reward: "+500 XP",
    rewardValue: 500,
    participants: 5981,
    icon: Leaf,
    color: "from-green-400 to-cyan-400",
  },
  {
    id: "plastic",
    title: "Zero Plastic Day",
    description:
      "Spend one full day without single-use plastic.",
    reward: "+180 XP",
    rewardValue: 180,
    participants: 12304,
    icon: Recycle,
    color: "from-cyan-400 to-blue-500",
  },
];

export default function Challenges() {
  const {
    community,
    joinChallenge,
  } = useCommunity();

  const completed =
    community.joinedChallenges.length;

  const streak =
    community.communityMember ? 24 : 0;
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);
if (!mounted) {
  return null;
}
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Weekly Challenges

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Complete missions.

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              Earn rewards.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Join thousands of climate explorers completing sustainability challenges together.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {challenges.map((challenge, index) => {

  const Icon = challenge.icon;

  const joined =
    community.joinedChallenges.includes(
      challenge.id
    );

  const joinedCount =
    challenge.participants +
    (joined ? 1 : 0);

  return (

    <motion.div
      key={challenge.id}
      initial={{
        opacity: 0,
        y: 50,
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
        y: -10,
        scale: 1.03,
      }}
      className={`rounded-[36px] border p-8 backdrop-blur-xl transition-all duration-300

      ${
        joined
          ? "border-emerald-400/40 bg-emerald-500/10"
          : "border-white/10 bg-white/5"
      }`}
    >

      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${challenge.color}`}
      >

        <Icon
          size={30}
          className="text-slate-900"
        />

      </div>

      <h3 className="mt-8 text-3xl font-black">

        {challenge.title}

      </h3>

      <p className="mt-6 leading-8 text-slate-400">

        {challenge.description}

      </p>

      <div className="mt-10 flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-500">

            Reward

          </p>

          <h3 className="text-2xl font-black text-emerald-400">

            {challenge.reward}

          </h3>

        </div>

        <div>

          <p className="text-sm text-slate-500">

            Joined

          </p>

          <motion.h3
            layout
            className="text-2xl font-black text-cyan-400"
          >

            {joinedCount.toLocaleString()}

          </motion.h3>

        </div>

      </div>

      <button

        disabled={joined}

        onClick={() =>
          joinChallenge(challenge.id)
        }

        className={`group mt-10 flex w-full items-center justify-center gap-3 rounded-full py-4 font-bold transition-all duration-300

        ${
          joined

            ? "cursor-default bg-emerald-500 text-white"

            : "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900 hover:scale-[1.02]"
        }`}

      >

        {joined ? (

          <>

            <Check size={20} />

            Joined

          </>

        ) : (

          <>

            Join Challenge

            <ArrowRight

              size={18}

              className="transition group-hover:translate-x-1"

            />

          </>

        )}

      </button>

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
  className="mt-24 rounded-[40px] border border-white/10 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"
>

  <div className="grid items-center gap-10 lg:grid-cols-2">

    <div>

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500">

        <Trophy
          size={32}
          className="text-slate-900"
        />

      </div>

      <h2 className="mt-8 text-5xl font-black">

        Monthly Event

      </h2>

      <p className="mt-8 text-xl leading-10 text-slate-300">

        Complete all weekly challenges and unlock the

        <span className="font-black text-emerald-400">

          {" "}Planet Guardian Badge

        </span>

      </p>

      <div className="mt-8">

        <div className="mb-3 flex items-center justify-between">

          <span className="text-slate-400">

            Challenge Progress

          </span>

          <span className="font-bold text-emerald-400">

            {completed}/3

          </span>

        </div>

        <div className="h-4 overflow-hidden rounded-full bg-white/10">

          <motion.div

            initial={{
              width: 0,
            }}

            animate={{
              width: `${(completed / 3) * 100}%`,
            }}

            transition={{
              duration: 0.8,
            }}

            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"

          />

        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-white/5 p-5">

        <h3 className="text-xl font-bold">

          {completed === 3
            ? "🏆 Planet Guardian Badge Unlocked"
            : "🌱 Keep Going"}

        </h3>

        <p className="mt-2 text-slate-400">

          {completed === 3

            ? "Congratulations! You completed every weekly challenge."

            : `${3 - completed} challenge${
                3 - completed === 1 ? "" : "s"
              } remaining to unlock the badge.`}

        </p>

      </div>

    </div>

    <div className="flex items-center justify-center">

      <motion.div

        whileHover={{
          scale: 1.03,
        }}

        className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center"

      >

        <Flame
          size={50}
          className="mx-auto text-orange-400"
        />

        <h3 className="mt-6 text-5xl font-black">

          {streak}

        </h3>

        <p className="mt-2 text-slate-400">

          Day Community Streak

        </p>

        <div className="mt-6 rounded-full bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-400">

          {community.communityMember

            ? "Community Member"

            : "Join Community"}

        </div>

      </motion.div>

    </div>

  </div>

</motion.div>

      </div>

    </section>
  );
}