"use client";

import {

  BarChart,

  Bar,

  XAxis,

  Tooltip,

  ResponsiveContainer,

} from "recharts";

import useCarbon from "@/hooks/useCarbon";

export default function CarbonBarChart() {

  const { profile } = useCarbon();

  if (!profile) {

    return null;

  }

  const data = [

    {

      category: "Transport",

      value: profile.transport,

    },

    {

      category: "Electricity",

      value: profile.electricity,

    },

    {

      category: "Food",

      value: profile.food,

    },

    {

      category: "Flights",

      value: profile.flights,

    },

  ];

  return (

    <div className="rounded-[36px] border border-white/10 bg-white/5 p-8">

      <h2 className="mb-8 text-3xl font-black">

        Emission Analysis

      </h2>

      <div className="h-80">

        <ResponsiveContainer>

          <BarChart data={data}>

            <XAxis dataKey="category" />

            <Tooltip />

            <Bar

              dataKey="value"

              radius={[10, 10, 0, 0]}

              fill="#10b981"

            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}