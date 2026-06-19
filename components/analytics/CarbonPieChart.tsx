"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import useCarbon from "@/hooks/useCarbon";

export default function CarbonPieChart() {

  const { profile } = useCarbon();

  if (!profile) {

    return null;

  }

  const data = [

    {

      name: "Transport",

      value: profile.transport,

    },

    {

      name: "Electricity",

      value: profile.electricity,

    },

    {

      name: "Food",

      value: profile.food,

    },

    {

      name: "Flights",

      value: profile.flights,

    },

  ];

  const colors = [

    "#10b981",

    "#06b6d4",

    "#6366f1",

    "#f59e0b",

  ];

  return (

    <div className="rounded-[36px] border border-white/10 bg-white/5 p-8">

      <h2 className="mb-8 text-3xl font-black">

        Carbon Breakdown

      </h2>

      <div className="h-80">

        <ResponsiveContainer>

          <PieChart>

            <Pie

              data={data}

              innerRadius={70}

              outerRadius={110}

              dataKey="value"

            >

              {data.map((entry, index) => (

                <Cell

                  key={index}

                  fill={colors[index]}

                />

              ))}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}