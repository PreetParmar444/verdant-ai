"use client";

import { motion } from "framer-motion";
import {
  EyeOff,
  Cloud,
  Wind,
  Factory,
  Trees,
} from "lucide-react";

const cards = [
  {
    icon: Factory,
    title: "Produced",
    text: "Energy, factories and transport release gases that cannot be seen with human eyes.",
    color: "from-red-400 to-orange-500",
  },
  {
    icon: Wind,
    title: "Spread",
    text: "Carbon travels silently across countries and oceans, affecting everyone equally.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Cloud,
    title: "Accumulated",
    text: "Tiny daily emissions stay in the atmosphere for decades and slowly warm our planet.",
    color: "from-purple-400 to-indigo-500",
  },
  {
    icon: Trees,
    title: "Absorbed",
    text: "Forests and oceans work tirelessly to remove carbon, but they cannot keep up forever.",
    color: "from-emerald-400 to-green-500",
  },
];

export default function InvisibleCarbon() {
  return (
    <section className="relative overflow-hidden bg-[#050b18] py-32">

      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <div>

            <p className="text-sm font-semibold uppercase tracking-[5px] text-cyan-400">

              The Invisible Enemy

            </p>

            <h2 className="mt-6 text-5xl font-black leading-tight md:text-6xl">

              If carbon had

              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">

                {" "}a color,

              </span>

              <br />

              we would live differently.

            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-400">

              Imagine every kilogram of CO₂ appearing as a dark cloud
              following us throughout the day.

              Every delivery, every unnecessary drive and every wasteful
              decision would become instantly visible.

            </p>

            <p className="mt-8 text-lg leading-9 text-slate-400">

              The climate crisis isn't invisible because it is small.

              It's invisible because our brains were never designed
              to perceive it.

            </p>

          </div>

          {/* Right */}

          <div className="relative flex justify-center">

            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [.7, 1, .7],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]"
            />

            <motion.div
              animate={{
                y: [-15, 15, -15],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="flex h-[360px] w-[360px] items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl"
            >

              <div className="flex h-[260px] w-[260px] items-center justify-center rounded-full border border-cyan-400/20 bg-gradient-to-br from-[#0c1629] to-[#040816]">

                <EyeOff
                  size={120}
                  className="text-cyan-300"
                />

              </div>

            </motion.div>

          </div>

        </div>

        {/* Cards */}

        <div className="mt-28 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {cards.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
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
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="group rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                >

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

        {/* Premium Quote */}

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
          className="mt-28 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent p-14 text-center backdrop-blur-xl"
        >

          <h3 className="text-4xl font-black md:text-5xl">

            "We protect what we can see.

            <br />

            Verdant helps us see what matters."

          </h3>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-300">

            Carbon footprints are invisible.
            Awareness makes them visible.
            Visibility creates responsibility.
            Responsibility creates action.

          </p>

        </motion.div>

      </div>

    </section>
  );
}