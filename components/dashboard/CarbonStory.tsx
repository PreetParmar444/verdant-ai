"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trees, ArrowRight, Sparkles } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { iconMap } from "@/lib/icons";
import { toTreeAbsorptionWeeks } from "@/lib/impact-equivalents";

export default function CarbonStory() {
  const { timeline, footprint } = useDashboard();
  const treeWeeks = toTreeAbsorptionWeeks(footprint.co2SavedTodayKg);

  return (
    <section className="relative overflow-hidden bg-[#07101d] py-28">
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">
            Today&apos;s Carbon Story
          </span>
          <h2 className="mt-8 text-5xl font-black leading-tight md:text-6xl">
            Every choice
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">
              tells a story.
            </span>
          </h2>
          <p className="mt-8 max-w-3xl text-xl leading-10 text-slate-400">
            Carbon is invisible. Stories aren&apos;t. Instead of showing
            numbers, Verdant transforms your daily decisions into a journey
            you can actually understand and remember.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {timeline.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                    <Icon size={30} className="text-slate-900" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-400">
                    {item.impactKg} kg CO₂
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-bold">
                  {item.time} • {item.title}
                </h3>
                <p className="mt-5 leading-8 text-slate-400">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden rounded-[36px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-transparent"
        >
          <div className="grid items-center lg:grid-cols-2">
            <div className="p-12">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                <Trees size={38} className="text-slate-900" aria-hidden="true" />
              </div>
              <h3 className="mt-8 text-5xl font-black leading-tight">
                Today&apos;s choices saved
                <span className="block text-emerald-400">about {treeWeeks} weeks</span>
                of a tree&apos;s work.
              </h3>
              <p className="mt-8 text-lg leading-9 text-slate-300">
                Combined, today&apos;s actions prevented enough carbon that a
                mature tree would need roughly {treeWeeks} weeks to absorb
                naturally.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-12">
              <div className="rounded-full bg-emerald-500/10 p-10">
                <Sparkles size={90} className="animate-pulse text-emerald-400" aria-hidden="true" />
              </div>
              <div className="mt-10 text-center">
                <h4 className="text-6xl font-black text-emerald-400">
                  {footprint.co2SavedTodayKg} kg
                </h4>
                <p className="mt-3 text-lg text-slate-400">CO₂ Saved Today</p>
              </div>
              <Link
                href="/story"
                className="group mt-10 flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-4 font-bold text-slate-900 transition hover:scale-105"
              >
                View Full Story
                <ArrowRight size={20} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}