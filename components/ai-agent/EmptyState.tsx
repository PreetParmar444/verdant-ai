"use client";

import { Sparkles } from "lucide-react";

interface Props {
  suggestions: string[];
  onSelect: (value: string) => void;
}

export default function EmptyState({
  suggestions,
  onSelect,
}: Props) {
  return (
    <div className="py-24">

      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-r from-emerald-400 to-cyan-400">

          <Sparkles
            size={36}
            className="text-slate-900"
          />

        </div>

        <h2 className="mt-8 text-5xl font-black">

          Verdant AI

        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-slate-400">

          Ask anything about sustainability,
          climate change, carbon footprint,
          renewable energy or eco-friendly living.

        </p>

      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-2">

        {suggestions.map((item) => (

          <button
            key={item}
            onClick={() => onSelect(item)}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left transition duration-300 hover:border-emerald-400 hover:bg-white/10"
          >

            <h3 className="text-lg font-semibold">

              {item}

            </h3>

          </button>

        ))}

      </div>

    </div>
  );
}