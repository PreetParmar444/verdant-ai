"use client";

interface Props {

  score: number;

  total: number;

}

export default function CarbonSummary({

  score,

  total,

}: Props) {

  return (

    <div className="rounded-[36px] border border-white/10 bg-white/5 p-8">

      <p className="text-slate-400">

        Sustainability Score

      </p>

      <h2 className="mt-4 text-6xl font-black text-emerald-400">

        {score}

      </h2>

      <p className="mt-4 text-lg">

        Total Emission

      </p>

      <h3 className="mt-2 text-3xl font-bold">

        {total.toFixed(1)} kg CO₂

      </h3>

    </div>

  );

}