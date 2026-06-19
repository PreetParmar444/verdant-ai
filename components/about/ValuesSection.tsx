"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Heart,
  Globe2,
  Rocket,
} from "lucide-react";

const values = [
  {
    icon: Eye,
    title: "Make the Invisible Visible",
    description:
      "Carbon is impossible to feel. We transform abstract numbers into stories, visuals and experiences that people instantly understand.",
    number: "01",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Heart,
    title: "Empathy Before Guilt",
    description:
      "People don't change because they are shamed. They change when they feel empowered and see small wins every day.",
    number: "02",
    color: "from-pink-400 to-red-400",
  },
  {
    icon: Globe2,
    title: "Collective Impact",
    description:
      "Climate action becomes powerful when communities, colleges and workplaces grow together instead of competing alone.",
    number: "03",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Rocket,
    title: "Technology for Good",
    description:
      "Artificial intelligence should guide better decisions, simplify sustainability and inspire meaningful habits.",
    number: "04",
    color: "from-purple-400 to-indigo-500",
  },
];

export default function ValuesSection() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[4px] text-emerald-400">

            Core Values

          </p>

          <h2 className="mt-5 text-5xl font-black md:text-6xl">

            Principles that shape

            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">

              {" "}every experience.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Verdant is designed around human psychology,
            behavioral science and beautiful experiences that
            naturally encourage sustainable choices.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">

          {values.map((value, index) => {

            const Icon = value.icon;

            return (

              <motion.div
                key={value.title}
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
                  duration: .6,
                  delay: index * .15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition-all"
              >

                <div className="absolute right-8 top-8 text-7xl font-black text-white/5">

                  {value.number}

                </div>

                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${value.color}`}
                >

                  <Icon
                    size={34}
                    className="text-black"
                  />

                </div>

                <h3 className="mt-8 text-3xl font-bold">

                  {value.title}

                </h3>

                <p className="mt-6 text-lg leading-9 text-slate-400">

                  {value.description}

                </p>

              </motion.div>

            );

          })}

        </div>

        <div className="mt-28 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent p-14 backdrop-blur-xl">

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-sm uppercase tracking-[4px] text-cyan-300">

                Design Philosophy

              </p>

              <h3 className="mt-5 text-5xl font-black leading-tight">

                Beautiful products create lasting habits.

              </h3>

            </div>

            <div className="flex items-center">

              <p className="text-lg leading-10 text-slate-300">

                We believe sustainability should feel as engaging as
                your favorite app, as intuitive as your favorite
                product and as rewarding as your favorite game.

                Every animation, every interaction and every story
                exists to inspire one more conscious decision.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}