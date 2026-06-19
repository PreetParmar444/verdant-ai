"use client";

import { motion } from "framer-motion";
import useCarbon from "@/hooks/useCarbon";

export default function EmissionBreakdown() {
  const { profile } = useCarbon();

  if (!profile) {
    return (
      <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <h2 className="text-3xl font-bold text-white">
          No Emission Data
        </h2>

        <p className="mt-4 text-slate-400">
          Calculate your carbon footprint to see the
          emission breakdown.
        </p>
      </div>
    );
  }

  const emissions = [
    {
      label: "🚗 Transport",
      value: Math.round(
        (profile.transport / profile.total) * 100
      ),
      amount: `${profile.transport.toFixed(1)} kg`,
    },
    {
      label: "⚡ Electricity",
      value: Math.round(
        (profile.electricity / profile.total) * 100
      ),
      amount: `${profile.electricity.toFixed(1)} kg`,
    },
    {
      label: "🍽 Food",
      value: Math.round(
        (profile.food / profile.total) * 100
      ),
      amount: `${profile.food.toFixed(1)} kg`,
    },
    {
      label: "✈ Flights",
      value: Math.round(
        (profile.flights / profile.total) * 100
      ),
      amount: `${profile.flights.toFixed(1)} kg`,
    },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      <h2 className="text-3xl font-black">
        Emission Breakdown
      </h2>

      <p className="mt-2 text-slate-400">
        Monthly carbon contribution
      </p>

      <div className="mt-8 space-y-7">
        {emissions.map((item) => (
          <div key={item.label}>
            <div className="mb-2 flex justify-between">
              <span>{item.label}</span>

              <span className="text-emerald-400">
                {item.amount}
              </span>
            </div>

            <div className="h-4 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${item.value}%`,
                }}
                transition={{
                  duration: 1,
                }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
              />
            </div>

            <p className="mt-2 text-right text-sm text-slate-400">
              {item.value}%
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}