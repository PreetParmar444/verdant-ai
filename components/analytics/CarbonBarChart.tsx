"use client";

import useCarbon from "@/hooks/useCarbon";

export default function CarbonBarChart() {
  const { profile } = useCarbon();

  if (!profile) {
    return (
      <div className="rounded-[36px] border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-bold">
          No Carbon Data
        </h2>

        <p className="mt-4 text-slate-400">
          Calculate your carbon footprint first.
        </p>
      </div>
    );
  }

  const items = [
    {
      label: "Transport",
      value: profile.transport,
    },
    {
      label: "Electricity",
      value: profile.electricity,
    },
    {
      label: "Food",
      value: profile.food,
    },
    {
      label: "Flights",
      value: profile.flights,
    },
  ];

  const max = Math.max(...items.map((i) => i.value));

  return (
    <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h2 className="text-3xl font-black">
        Emission Analysis
      </h2>

      <div className="mt-8 space-y-6">
        {items.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex justify-between">
              <span>{item.label}</span>

              <span className="text-emerald-400">
                {item.value.toFixed(1)} kg
              </span>
            </div>

            <div className="h-4 rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                style={{
                  width: `${(item.value / max) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}