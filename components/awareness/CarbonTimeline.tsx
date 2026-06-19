"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Car,
  UtensilsCrossed,
  ShoppingBag,
  Home,
  Moon,
  ArrowDown,
} from "lucide-react";

const timeline = [
  {
    icon: Coffee,
    title: "Breakfast",
    time: "08:00 AM",
    carbon: "0.4 kg",
    story:
      "A locally sourced breakfast starts your day with a smaller footprint.",
    color: "from-yellow-400 to-orange-400",
  },
  {
    icon: Car,
    title: "Commute",
    time: "09:00 AM",
    carbon: "1.8 kg",
    story:
      "Driving alone becomes the biggest contributor of your morning.",
    color: "from-red-400 to-orange-500",
  },
  {
    icon: UtensilsCrossed,
    title: "Lunch",
    time: "01:00 PM",
    carbon: "1.2 kg",
    story:
      "Choosing a plant-based meal cuts almost half the emissions.",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: ShoppingBag,
    title: "Shopping",
    time: "05:00 PM",
    carbon: "0.9 kg",
    story:
      "One extra delivery creates emissions that last beyond today.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Home,
    title: "Evening",
    time: "08:00 PM",
    carbon: "1.1 kg",
    story:
      "AC and electricity quietly increase your daily footprint.",
    color: "from-purple-400 to-indigo-500",
  },
];

export default function CarbonTimeline() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

            Daily Carbon Journey

          </span>

          <h2 className="mt-8 text-5xl md:text-7xl font-black">

            A normal day.

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              Invisible decisions.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Every action leaves a tiny footprint.
            Together they shape the future.

          </p>

        </div>

        <div className="relative mx-auto mt-24 max-w-5xl">

          <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-emerald-400 via-cyan-400 to-transparent lg:block" />

          <div className="space-y-12">

            {timeline.map((item, index) => {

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
                    delay: index * .15,
                  }}
                  className={`grid items-center gap-10 lg:grid-cols-2 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >

                  <div className="rounded-[34px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                    >

                      <Icon
                        size={30}
                        className="text-slate-900"
                      />

                    </div>

                    <p className="mt-8 text-sm uppercase tracking-[4px] text-slate-500">

                      {item.time}

                    </p>

                    <h3 className="mt-4 text-4xl font-black">

                      {item.title}

                    </h3>

                    <p className="mt-6 text-lg leading-9 text-slate-400">

                      {item.story}

                    </p>

                  </div>

                  <div className="flex flex-col items-center">

                    <motion.div
                      whileHover={{
                        scale: 1.08,
                      }}
                      className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10"
                    >

                      <span className="text-4xl font-black text-emerald-400">

                        {item.carbon}

                      </span>

                      <span className="mt-2 text-sm text-slate-400">

                        CO₂

                      </span>

                    </motion.div>

                    {index !== timeline.length - 1 && (
                      <ArrowDown
                        className="mt-6 text-slate-600"
                        size={28}
                      />
                    )}

                  </div>

                </motion.div>

              );

            })}

          </div>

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
          className="mx-auto mt-24 max-w-5xl rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"
        >

          <Moon
            size={44}
            className="text-cyan-400"
          />

          <h3 className="mt-8 text-4xl font-black">

            End of your day

          </h3>

          <p className="mt-8 text-2xl leading-10 text-slate-300">

            Nothing looked unusual.

            Yet every tiny decision accumulated into

            <span className="font-black text-emerald-400">

              {" "}5.4 kg of CO₂.

            </span>

            Awareness is the first step toward changing tomorrow.

          </p>

        </motion.div>

      </div>

    </section>
  );
}