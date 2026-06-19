"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Car,
  ShoppingCart,
  Home,
  Factory,
  Trees,
} from "lucide-react";

const timeline = [
  {
    icon: Coffee,
    time: "08:00 AM",
    title: "Morning Coffee",
    impact: "+0.18 kg CO₂",
    description:
      "Milk production, transportation and packaging quietly contribute to your footprint.",
    color: "from-yellow-400 to-orange-400",
  },
  {
    icon: Car,
    time: "09:00 AM",
    title: "Daily Commute",
    impact: "+2.40 kg CO₂",
    description:
      "A single car trip emits more than many people imagine.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: ShoppingCart,
    time: "01:00 PM",
    title: "Food Delivery",
    impact: "+1.10 kg CO₂",
    description:
      "Packaging, cooking and delivery together create hidden emissions.",
    color: "from-pink-400 to-purple-500",
  },
  {
    icon: Home,
    time: "07:00 PM",
    title: "Electricity Usage",
    impact: "+1.85 kg CO₂",
    description:
      "AC, charging devices and appliances all contribute throughout the evening.",
    color: "from-emerald-400 to-green-500",
  },
];

export default function ImpactTimeline() {
  return (
    <section className="relative bg-[#040816] py-32 overflow-hidden">

      <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-sm uppercase tracking-[4px] font-semibold text-cyan-400">

            One Ordinary Day

          </p>

          <h2 className="mt-6 text-5xl md:text-6xl font-black">

            Every decision

            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">

              {" "}leaves a footprint.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            The biggest climate problem isn't pollution.

            It's invisibility.

            Verdant reveals the story behind everyday life.

          </p>

        </div>

        <div className="relative mt-24">

          <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-emerald-400 to-transparent lg:block" />

          <div className="space-y-16">

            {timeline.map((item, index) => {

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
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  viewport={{
                    once: true,
                  }}
                  className={`flex flex-col items-center gap-8 lg:flex-row ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >

                  <div className="flex-1">

                    <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-emerald-400/30 hover:bg-white/10">

                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                      >

                        <Icon
                          size={30}
                          className="text-black"
                        />

                      </div>

                      <p className="mt-6 text-sm uppercase tracking-[3px] text-cyan-300">

                        {item.time}

                      </p>

                      <h3 className="mt-3 text-3xl font-bold">

                        {item.title}

                      </h3>

                      <p className="mt-5 text-lg leading-8 text-slate-400">

                        {item.description}

                      </p>

                      <div className="mt-8 inline-flex rounded-full bg-emerald-400/10 px-5 py-2 text-emerald-400 font-semibold">

                        {item.impact}

                      </div>

                    </div>

                  </div>

                  <div className="hidden lg:flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-[#081324]">

                    <div className="h-5 w-5 rounded-full bg-cyan-400" />

                  </div>

                  <div className="hidden lg:block flex-1" />

                </motion.div>

              );
            })}

          </div>

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-32 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12 text-center backdrop-blur-xl"
        >

          <Trees
            size={60}
            className="mx-auto text-emerald-400"
          />

          <h3 className="mt-8 text-4xl font-black">

            Awareness changes behavior.

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-300">

            People don't need more statistics.

            They need stories, context and feedback that transform invisible
            emissions into visible choices.

            That's exactly what Verdant does.

          </p>

        </motion.div>

      </div>

    </section>
  );
}