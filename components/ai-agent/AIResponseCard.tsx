"use client";

import { motion } from "framer-motion";

import {
  Leaf,
  Target,
  Sparkles,
  Copy,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

interface AIResponse {
  summary: string;
  tips: string[];
  carbon_saved: string;
  challenge: string;
}

export default function AIResponseCard({
  data,
}: {
  data: AIResponse;
}) {
  async function copyResponse() {
    const text = `
Summary:
${data.summary}

Tips:
${data.tips.join("\n")}

Carbon Saved:
${data.carbon_saved}

Challenge:
${data.challenge}
`;

    await navigator.clipboard.writeText(text);
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Header */}

      <div className="flex items-center gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

          <Sparkles
            size={28}
            className="text-slate-900"
          />

        </div>

        <div>

          <h2 className="text-2xl font-black">

            Verdant AI

          </h2>

          <p className="text-sm text-emerald-400">

            Sustainability Expert

          </p>

        </div>

      </div>

      {/* Summary */}

      <div className="mt-10">

        <h3 className="mb-4 text-2xl font-bold">

          📋 Summary

        </h3>

        <p className="leading-8 text-slate-300">

          {data.summary}

        </p>

      </div>

      {/* Tips */}

      <div className="mt-10">

        <h3 className="mb-6 text-2xl font-bold">

          💡 Recommendations

        </h3>

        <div className="space-y-4">

          {data.tips.map((tip, index) => (

            <motion.div
              key={index}
              whileHover={{
                x: 6,
              }}
              className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
            >

              <CheckCircle2
                size={22}
                className="mt-1 text-emerald-400"
              />

              <p className="leading-7 text-slate-300">

                {tip}

              </p>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Stats */}

      <div className="mt-10 grid gap-6 md:grid-cols-2">

        <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-6">

          <Leaf
            size={34}
            className="text-emerald-400"
          />

          <p className="mt-6 text-sm uppercase tracking-wider text-slate-400">

            Estimated Carbon Saving

          </p>

          <h3 className="mt-2 text-4xl font-black text-emerald-400">

            {data.carbon_saved}

          </h3>

        </div>

        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-6">

          <Target
            size={34}
            className="text-cyan-400"
          />

          <p className="mt-6 text-sm uppercase tracking-wider text-slate-400">

            Daily Challenge

          </p>

          <h3 className="mt-3 text-lg font-semibold leading-8">

            {data.challenge}

          </h3>

        </div>

      </div>

      {/* Footer */}

      <div className="mt-10 flex flex-wrap gap-4">

        <button
          onClick={copyResponse}
          className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 transition hover:bg-white/10"
        >

          <Copy size={18} />

          Copy

        </button>

        <button
          className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 transition hover:bg-white/10"
        >

          <RotateCcw size={18} />

          Regenerate

        </button>

      </div>

    </motion.div>
  );
}