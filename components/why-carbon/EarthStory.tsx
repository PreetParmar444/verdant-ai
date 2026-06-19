"use client";

import { motion } from "framer-motion";
import {
  Sun,
  Trees,
  CloudRain,
  Fish,
  Mountain,
  Leaf,
} from "lucide-react";

const timeline = [
  {
    year: "Today",
    title: "Small Choices",
    description:
      "Millions of invisible daily decisions quietly add carbon into our atmosphere.",
    icon: Leaf,
    color: "from-emerald-400 to-green-500",
  },
  {
    year: "Tomorrow",
    title: "Warmer Cities",
    description:
      "More heatwaves, higher AC usage and increasing energy demand become the new normal.",
    icon: Sun,
    color: "from-yellow-400 to-orange-500",
  },
  {
    year: "Next Decade",
    title: "Changing Nature",
    description:
      "Forests, rivers and wildlife struggle to adapt as temperatures continue rising.",
    icon: Trees,
    color: "from-green-400 to-emerald-500",
  },
  {
    year: "Future",
    title: "Our Shared Planet",
    description:
      "The future depends on millions of people making one better decision every day.",
    icon: Mountain,
    color: "from-cyan-400 to-blue-500",
  },
];

const ecosystem = [
  {
    icon: CloudRain,
    title: "Cleaner Air",
    text: "Lower emissions improve air quality and reduce pollution.",
  },
  {
    icon: Fish,
    title: "Healthier Oceans",
    text: "Less carbon means stronger marine ecosystems and biodiversity.",
  },
  {
    icon: Trees,
    title: "Growing Forests",
    text: "Healthy forests absorb carbon and cool our planet naturally.",
  },
];

export default function EarthStory() {
  return (
    <section className="relative overflow-hidden bg-[#050b18] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[5px] text-emerald-400">

            The Story of Earth

          </p>

          <h2 className="mt-6 text-5xl md:text-7xl font-black">

            Every action writes

            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">

              {" "}the next chapter.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Climate change isn't a single event.

            It's a story written every day by billions of small decisions.

          </p>

        </div>

        <div className="relative mt-28">

          <div className="absolute left-6 top-0 hidden h-full w-[2px] bg-gradient-to-b from-emerald-400 to-transparent lg:block" />

          <div className="space-y-14">

            {timeline.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="flex gap-8"
                >

                  <div
                    className={`hidden lg:flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${item.color}`}
                  >
                    <Icon
                      size={26}
                      className="text-black"
                    />
                  </div>

                  <div className="flex-1 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

                    <p className="text-sm uppercase tracking-[4px] text-cyan-300">

                      {item.year}

                    </p>

                    <h3 className="mt-3 text-3xl font-bold">

                      {item.title}

                    </h3>

                    <p className="mt-5 text-lg leading-9 text-slate-400">

                      {item.description}

                    </p>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

        <div className="mt-28 grid gap-8 lg:grid-cols-3">

          {ecosystem.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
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
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                  <Icon
                    size={28}
                    className="text-black"
                  />

                </div>

                <h3 className="mt-7 text-2xl font-bold">

                  {item.title}

                </h3>

                <p className="mt-5 leading-8 text-slate-400">

                  {item.text}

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
          className="mt-28 rounded-[42px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent p-16 text-center backdrop-blur-xl"
        >

          <h3 className="text-5xl font-black">

            The planet doesn't need

            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

              {" "}a few perfect people.

            </span>

          </h3>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-slate-300">

            It needs millions of ordinary people making slightly
            better choices every single day.

            Awareness is where that journey begins.

          </p>

        </motion.div>

      </div>

    </section>
  );
}