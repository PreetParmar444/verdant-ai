"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  Globe2,
  Trees,
  CloudSun,
  ArrowRight,
} from "lucide-react";

const stories = [
  {
    title: "If Everyone Lived Like You",
    subtitle: "Today's Projection",
    value: "−18%",
    text: "Global emissions would decrease significantly while cities become cleaner and greener.",
    icon: Globe2,
  },
  {
    title: "One Better Decision Every Day",
    subtitle: "One Year Later",
    value: "−1.2 Tonnes",
    text: "The average person could save enough carbon to equal planting dozens of mature trees.",
    icon: Trees,
  },
  {
    title: "Future Planet",
    subtitle: "AI Simulation",
    value: "2050",
    text: "Cleaner skies, healthier ecosystems and sustainable communities become the new normal.",
    icon: CloudSun,
  },
];

export default function AIStory() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-36">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-6 py-2 text-emerald-300">

            <Sparkles size={16} />

            AI Climate Story

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Imagine a world

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              shaped by your choices.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            AI converts daily actions into a visual future,
            helping people understand long-term environmental impact.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {stories.map((story, index) => {

            const Icon = story.icon;

            return (

              <motion.div
                key={story.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                  <Icon
                    size={32}
                    className="text-slate-900"
                  />

                </div>

                <p className="mt-8 text-sm uppercase tracking-[4px] text-slate-500">

                  {story.subtitle}

                </p>

                <h3 className="mt-4 text-3xl font-black">

                  {story.title}

                </h3>

                <div className="mt-8 text-6xl font-black text-emerald-400">

                  {story.value}

                </div>

                <p className="mt-8 leading-9 text-slate-400">

                  {story.text}

                </p>

              </motion.div>

            );

          })}

        </div>

        <motion.div

          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}

          className="mt-24 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-14"
        >

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                <Brain
                  size={42}
                  className="text-slate-900"
                />

              </div>

              <h2 className="mt-8 text-5xl font-black">

                AI Generated

                <br />

                Carbon Story

              </h2>

              <p className="mt-8 text-xl leading-10 text-slate-300">

                Your lifestyle suggests a strong preference
                for sustainable choices. By replacing just
                two high-emission habits every week, your
                yearly footprint could reduce by nearly
                <span className="font-black text-emerald-400">
                  {" "}1.2 tonnes CO₂.
                </span>

              </p>

            </div>

            <div>

              <div className="rounded-[32px] border border-white/10 bg-[#0b1528] p-10">

                <p className="text-slate-500">

                  AI Prediction

                </p>

                <h3 className="mt-5 text-4xl font-black">

                  Cleaner Future

                </h3>

                <div className="mt-10 h-4 overflow-hidden rounded-full bg-white/10">

                  <motion.div

                    initial={{ width: 0 }}
                    whileInView={{ width: "84%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}

                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                  />

                </div>

                <button className="mt-10 flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-bold text-slate-900 transition hover:scale-105">

                  Generate New Story

                  <ArrowRight size={18} />

                </button>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}