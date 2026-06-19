"use client";

interface Props {

  transport: number;

}

export default function RecommendationCard({

  transport,

}: Props) {

  const recommendation =

    transport > 250

      ? "Your transport emissions are high. Try public transport or cycling twice a week."

      : "Great job! Continue using sustainable transportation.";

  return (

    <div className="rounded-[36px] border border-cyan-400/20 bg-cyan-500/10 p-8">

      <h2 className="text-3xl font-black">

        🤖 AI Recommendation

      </h2>

      <p className="mt-6 leading-8 text-slate-300">

        {recommendation}

      </p>

    </div>

  );

}