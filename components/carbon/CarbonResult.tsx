"use client";

import { CarbonResult } from "@/lib/carbonEngine";

export default function CarbonResultCard({

  result,

}: {

  result: CarbonResult;

}) {

  return (

    <div className="rounded-3xl bg-white/5 p-8">

      <h2 className="text-4xl font-black">

        Your Results

      </h2>

      <div className="mt-8 space-y-5">

        <div className="flex justify-between">

          <span>🚗 Transport</span>

          <span>

            {result.transportEmission.toFixed(1)} kg

          </span>

        </div>

        <div className="flex justify-between">

          <span>⚡ Electricity</span>

          <span>

            {result.electricityEmission.toFixed(1)} kg

          </span>

        </div>

        <div className="flex justify-between">

          <span>✈ Flights</span>

          <span>

            {result.flightEmission.toFixed(1)} kg

          </span>

        </div>

        <div className="flex justify-between">

          <span>🍽 Food</span>

          <span>

            {result.foodEmission.toFixed(1)} kg

          </span>

        </div>

        <hr className="border-white/10" />

        <div className="flex justify-between text-3xl font-black text-emerald-400">

          <span>Total</span>

          <span>

            {result.totalEmission.toFixed(1)} kg

          </span>

        </div>

      </div>

    </div>

  );

}