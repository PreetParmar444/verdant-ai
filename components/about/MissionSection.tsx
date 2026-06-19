"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Users,
  Trophy,
} from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "Awareness",
    description:
      "Transform invisible carbon emissions into simple stories that anyone can understand.",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    icon: Sparkles,
    title: "Behavior",
    description:
      "Use AI and psychology to create sustainable habits instead of temporary motivation.",
    gradient: "from-emerald-400 to-green-500",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "People stay consistent when progress is shared with friends, colleges and workplaces.",
    gradient: "from-purple-400 to-pink-500",
  },
  {
    icon: Trophy,
    title: "Gamification",
    description:
      "Every sustainable action grows forests, restores rivers and unlocks achievements.",
    gradient: "from-yellow-400 to-orange-500",
  },
];

export default function MissionSection() {
  return (
    <section className="relative overflow-hidden bg-[#050d1d] py-32">

      <div className="absolute left-1/2 top-20 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="max-w-4xl">

          <p className="text-sm font-semibold uppercase tracking-[4px] text-emerald-400">

            Our Mission

          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight md:text-6xl">

            Build a generation that

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}acts because it understands.

            </span>

          </h2>

          <p className="mt-8 text-xl leading-10 text-slate-400">

            Most climate products measure footprints.

            Verdant measures awareness.

            When people truly understand their impact,

            better choices become natural.

          </p>

        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2">

          {pillars.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: .6,
                  delay: index * .15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="group rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all"
              >

                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${item.gradient}`}
                >

                  <Icon
                    size={34}
                    className="text-black"
                  />

                </div>

                <h3 className="mt-8 text-3xl font-bold">

                  {item.title}

                </h3>

                <p className="mt-6 text-lg leading-9 text-slate-400">

                  {item.description}

                </p>

              </motion.div>

            );

          })}

        </div>

        <motion.div

          initial={{ opacity: 0, scale: .95 }}

          whileInView={{ opacity: 1, scale: 1 }}

          viewport={{ once: true }}

          transition={{ duration: .7 }}

          className="mt-24 rounded-[40px] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 p-14 backdrop-blur-xl"

        >

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-sm uppercase tracking-[4px] text-cyan-300">

                The Big Vision

              </p>

              <h3 className="mt-5 text-5xl font-black leading-tight">

                A world where every daily decision has a visible environmental story.

              </h3>

            </div>

            <div className="flex items-center">

              <p className="text-lg leading-10 text-slate-300">

                Imagine ordering food and instantly seeing a living forest
                react to your choice.

                Imagine your office competing to restore rivers.

                Imagine sustainability becoming addictive instead of boring.

                That's the future we're building.

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}