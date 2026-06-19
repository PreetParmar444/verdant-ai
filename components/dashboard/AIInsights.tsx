"use client";
import { useDashboard } from "@/context/DashboardContext";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Send } from "lucide-react";
//import { useDashboard } from "@/context/DashboardContext";
import { iconMap } from "@/lib/icons";
import { toSmartphoneCharges } from "@/lib/impact-equivalents";

const TREND_STYLES = {
  positive: { value: "text-emerald-400", chip: "bg-emerald-500/10" },
  negative: { value: "text-amber-400", chip: "bg-amber-500/10" },
} as const;

export default function AIInsights() {
  const { insights, coachMessages, sendCoachMessage, footprint, profile } =
    useDashboard();
  const [draft, setDraft] = useState("");

  const weeklySmartphoneCharges = toSmartphoneCharges(footprint.weeklyCo2SavedKg);
  const projectedAnnualTonnes = (
    (footprint.weeklyCo2SavedKg * 52) /
    1000
  ).toFixed(1);

  const handleSend = () => {
    if (!draft.trim()) return;
    sendCoachMessage(draft);
    setDraft("");
  };

  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">
      <div className="absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[170px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
            AI Sustainability Coach
          </span>
          <h2 className="mt-8 text-5xl font-black md:text-7xl">
            Your personal
            <span className="block bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">
              climate mentor.
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-slate-400">
            More than a chatbot. Verdant understands your habits, predicts
            your impact, and suggests the smallest actions that create the
            biggest change.
          </p>
        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          {/* Chat */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                <Brain size={30} className="text-slate-900" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Verdant AI</h3>
                <p className="text-sm text-emerald-400">● Online &amp; Learning</p>
              </div>
            </div>

            <div className="mt-10 space-y-5">
              {coachMessages.map((message) => (
                <div
                  key={message.id}
                  className={
                    message.from === "user"
                      ? "ml-auto max-w-[80%] rounded-3xl rounded-br-md bg-white/10 p-5"
                      : "max-w-[85%] rounded-3xl rounded-bl-md bg-emerald-500/10 p-5"
                  }
                >
                  <p className="leading-8 text-slate-300">{message.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSend();
                }}
                placeholder="Ask Verdant AI anything..."
                className="flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-slate-200 placeholder:text-slate-500 focus:border-emerald-400/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSend}
                aria-label="Send message"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900 transition hover:scale-105"
              >
                <Send size={20} />
              </button>
            </div>
          </motion.div>

          {/* Right */}
          <div className="space-y-6">
            {insights.map((item, index) => {
              const Icon = iconMap[item.icon];
              const styles = TREND_STYLES[item.trend];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">
                      <Icon size={24} className="text-slate-900" aria-hidden="true" />
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xl font-black ${styles.chip} ${styles.value}`}>
                      {item.value}
                    </span>
                  </div>
                  <h3 className="mt-7 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-8 text-slate-400">{item.description}</p>
                </motion.div>
              );
            })}

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-[30px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-8"
            >
              <Sparkles size={36} className="text-emerald-400" aria-hidden="true" />
              <h3 className="mt-5 text-3xl font-black">AI Prediction</h3>
              <p className="mt-4 leading-8 text-slate-300">
                This week&apos;s habits already saved enough carbon to charge{" "}
                <span className="font-bold text-emerald-400">
                  {weeklySmartphoneCharges.toLocaleString()}
                </span>{" "}
                smartphones. Keep this pace for a year and you&apos;re on
                track to cut roughly{" "}
                <span className="font-bold text-cyan-400">
                  {projectedAnnualTonnes} tonnes
                </span>{" "}
                of CO₂ — enough to move {profile.name} into the top 5%
                sustainability ranking.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}