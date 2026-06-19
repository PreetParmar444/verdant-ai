"use client";

import { motion } from "framer-motion";
import {
  Trees,
  Bird,
  Droplets,
  Sun,
  Wind,
  Sparkles,
} from "lucide-react";

const future = [
  {
    icon: Trees,
    title: "Growing Forests",
    description:
      "Every sustainable habit contributes to healthier ecosystems and increased biodiversity.",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Droplets,
    title: "Cleaner Rivers",
    description:
      "Responsible consumption reduces waste and protects freshwater resources.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Bird,
    title: "Returning Wildlife",
    description:
      "Reduced pollution creates habitats where nature can thrive again.",
    color: "from-purple-400 to-pink-500",
  },
  {
    icon: Sun,
    title: "Healthier Cities",
    description:
      "Cleaner transport and renewable energy improve life for millions of people.",
    color: "from-yellow-400 to-orange-500",
  },
];

export default function BetterFuture() {
  return (
    <section className="relative overflow-hidden bg-[#050b18] py-32">

      <div className="absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[5px] text-emerald-400">

            Imagine Tomorrow

          </p>

          <h2 className="mt-6 text-5xl md:text-7xl font-black leading-tight">

            One million people.

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              One better choice.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-slate-400">

            Climate action doesn't begin with governments.

            It begins when ordinary people understand the invisible
            consequences of ordinary decisions.

          </p>

        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {future.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="group rounded-[34px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-emerald-400/30"
              >

                <div
                  className={`flex h-18 w-18 h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                >

                  <Icon
                    size={30}
                    className="text-black"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold">

                  {item.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-400">

                  {item.description}

                </p>

              </motion.div>

            );

          })}

        </div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mt-28 overflow-hidden rounded-[42px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent"
        >

          <div className="grid lg:grid-cols-2">

            <div className="p-14">

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                <Wind
                  size={36}
                  className="text-black"
                />

              </div>

              <h3 className="mt-8 text-5xl font-black leading-tight">

                Your future isn't built tomorrow.

              </h3>

              <h3 className="mt-2 text-5xl font-black text-emerald-400">

                It's built today.

              </h3>

              <p className="mt-8 text-lg leading-9 text-slate-300">

                Every metro ride, every reusable bottle,
                every plant-based meal and every conscious purchase
                quietly shapes a cleaner future.

              </p>

            </div>

            <div className="flex items-center justify-center bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 p-14">

              <div className="text-center">

                <div className="inline-flex h-40 w-40 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-500/10">

                  <Sparkles
                    size={90}
                    className="text-emerald-400 animate-pulse"
                  />

                </div>

                <h4 className="mt-10 text-4xl font-black">

                  Awareness

                </h4>

                <div className="my-3 text-emerald-400 text-2xl">

                  ↓

                </div>

                <h4 className="text-4xl font-black">

                  Action

                </h4>

                <div className="my-3 text-cyan-400 text-2xl">

                  ↓

                </div>

                <h4 className="text-4xl font-black text-cyan-300">

                  Impact

                </h4>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}