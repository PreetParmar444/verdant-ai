"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Earth,
  Users,
  ArrowUpRight,
} from "lucide-react";

const cards = [
  {
    icon: BrainCircuit,
    title: "Awareness",
    description:
      "Carbon becomes stories, emotions and relatable experiences instead of boring numbers.",
  },
  {
    icon: Earth,
    title: "Action",
    description:
      "Small daily decisions compound into measurable environmental impact.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Friends, colleges and workplaces compete to build a greener future together.",
  },
];

export default function Mission() {
  return (
    <section
      id="mission"
      className="relative bg-[#040816] py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <p className="mb-5 text-sm font-semibold tracking-[5px] text-emerald-400 uppercase">

              Our Mission

            </p>

            <h2 className="text-5xl font-black leading-tight md:text-6xl">

              We don't calculate

              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">

                {" "}carbon.

              </span>

              <br />

              We make people

              <br />

              care about it.

            </h2>

            <p className="mt-10 max-w-xl text-lg leading-9 text-slate-400">

              Verdant transforms invisible emissions into
              meaningful stories, interactive experiences,
              and daily habits that inspire long-term
              sustainable behavior.

            </p>

            <button className="group mt-12 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-7 py-4 backdrop-blur-xl transition hover:border-emerald-400/40 hover:bg-white/10">

              Learn More

              <ArrowUpRight
                size={18}
                className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </button>

          </motion.div>

          <div className="space-y-6">

            {cards.map((item, index) => {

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
                  transition={{
                    delay: index * .15,
                  }}
                  viewport={{
                    once: true,
                  }}
                  whileHover={{
                    scale: 1.02,
                    x: 10,
                  }}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition"
                >

                  <div className="flex items-center gap-6">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/20">

                      <Icon
                        size={30}
                        className="text-emerald-400"
                      />

                    </div>

                    <div>

                      <h3 className="text-2xl font-bold">

                        {item.title}

                      </h3>

                      <p className="mt-2 max-w-md leading-7 text-slate-400">

                        {item.description}

                      </p>

                    </div>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}