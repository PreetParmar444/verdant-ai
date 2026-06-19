"use client";

import { motion } from "framer-motion";
import {
  Car,
  Utensils,
  ShoppingBag,
  Zap,
  ArrowDown,
} from "lucide-react";

const stories = [
  {
    icon: Car,
    title: "One Drive",
    description:
      "A short commute feels insignificant, yet millions of identical decisions quietly reshape our atmosphere every day.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Utensils,
    title: "One Meal",
    description:
      "Lunch isn't just food. It carries a hidden journey of farming, transport, energy and waste that most people never see.",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: ShoppingBag,
    title: "One Order",
    description:
      "Convenience has an invisible supply chain. Every package travels thousands of kilometers before reaching your door.",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Zap,
    title: "One Switch",
    description:
      "Electricity powers our lives, but the source determines whether our future becomes cleaner or hotter.",
    color: "from-purple-400 to-pink-500",
  },
];

export default function StorySection() {
  return (
    <section className="relative overflow-hidden bg-[#050b18] py-32">

      <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="max-w-4xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-emerald-400">
            Our Story
          </p>

          <h2 className="text-5xl font-black leading-tight md:text-6xl">

            Climate change isn't created

            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">

              {" "}by one big decision.

            </span>

          </h2>

          <p className="mt-8 text-xl leading-10 text-slate-400">

            It is created by billions of invisible choices repeated every
            single day.

            The problem isn't that people don't care.

            The problem is that people cannot see the impact.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">

          {stories.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl transition"
              >

                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${item.color}`}
                >
                  <Icon
                    size={36}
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

        <div className="mt-28 flex justify-center">

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="flex flex-col items-center"
          >

            <ArrowDown
              size={32}
              className="text-emerald-400"
            />

            <p className="mt-4 text-sm uppercase tracking-[3px] text-slate-500">

              Keep Scrolling

            </p>

          </motion.div>

        </div>

      </div>

    </section>
  );
}