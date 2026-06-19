"use client";

import { motion } from "framer-motion";
import {
  Target,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Trophy,
  Leaf,
  Star,
} from "lucide-react";

const goals = [
  {
    title: "Use Public Transport 3 Times",
    progress: 80,
    status: "2 / 3 Completed",
    icon: Target,
  },
  {
    title: "Plant-Based Meals",
    progress: 60,
    status: "6 / 10 Meals",
    icon: Leaf,
  },
  {
    title: "Reduce Electricity Usage",
    progress: 45,
    status: "45% Goal",
    icon: TrendingUp,
  },
];

const milestones = [
  "7 Day Eco Streak",
  "100 XP Earned",
  "First Carbon Report",
  "Community Challenge",
];

export default function PersonalizedPlan() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">

            <Calendar size={16} />

            AI Personalized Roadmap

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Your sustainability

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              journey.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            AI continuously learns from your progress
            and creates an adaptive weekly action plan.

          </p>

        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-2">

          <div className="rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

            <h3 className="text-4xl font-black">

              Weekly Goals

            </h3>

            <div className="mt-10 space-y-8">

              {goals.map((goal, index) => {

                const Icon = goal.icon;

                return (

                  <motion.div

                    key={goal.title}

                    initial={{
                      opacity: 0,
                      y: 30,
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

                  >

                    <div className="mb-4 flex items-center justify-between">

                      <div className="flex items-center gap-3">

                        <Icon
                          className="text-emerald-400"
                          size={22}
                        />

                        <span className="font-semibold">

                          {goal.title}

                        </span>

                      </div>

                      <span className="text-cyan-400 font-bold">

                        {goal.status}

                      </span>

                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-white/10">

                      <motion.div

                        initial={{
                          width: 0,
                        }}

                        whileInView={{
                          width: `${goal.progress}%`,
                        }}

                        transition={{
                          duration: 1.2,
                        }}

                        viewport={{
                          once: true,
                        }}

                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"

                      />

                    </div>

                  </motion.div>

                );

              })}

            </div>

          </div>

          <div className="space-y-8">

            <div className="rounded-[40px] border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-10">

              <Trophy
                size={52}
                className="text-yellow-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                Weekly Score

              </h2>

              <h3 className="mt-8 text-7xl font-black text-emerald-400">

                82%

              </h3>

              <p className="mt-6 text-xl leading-9 text-slate-300">

                AI predicts you'll achieve your monthly
                sustainability goal ahead of schedule.

              </p>

            </div>

            <div className="rounded-[40px] border border-white/10 bg-white/5 p-10">

              <h3 className="flex items-center gap-3 text-3xl font-black">

                <Star className="text-yellow-400" />

                Milestones

              </h3>

              <div className="mt-8 space-y-5">

                {milestones.map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >

                    <CheckCircle2
                      size={22}
                      className="text-emerald-400"
                    />

                    <span className="text-lg text-slate-300">

                      {item}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}