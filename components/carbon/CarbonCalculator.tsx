"use client";

import { useState } from "react";
import useCarbon from "@/hooks/useCarbon";

import {

  calculateCarbon,

  CarbonResult,

} from "@/lib/carbonEngine";

import CarbonResultCard from "./CarbonResult";

export default function CarbonCalculator() {

  const [transport, setTransport] = useState(20);

  const [electricity, setElectricity] = useState(120);

  const [flights, setFlights] = useState(0);

  const [diet, setDiet] = useState<

    "veg" | "mixed" | "nonveg"

  >("veg");

  const [result, setResult] =

    useState<CarbonResult | null>(null);
  const { updateProfile } = useCarbon();

  function calculate() {

    const data = calculateCarbon({

        transport,

        electricity,

        flights,

        diet,

    });

    setResult(data);

    updateProfile({

        transport: data.transportEmission,

        electricity: data.electricityEmission,

        flights: data.flightEmission,

        food: data.foodEmission,

        total: data.totalEmission,

        score: Math.max(

            0,

            Math.round(

                1000 -

                data.totalEmission

            )

        ),

    });

}
  return (

    <div>

      <h1 className="text-6xl font-black">

        Carbon Calculator

      </h1>

      <p className="mt-4 text-slate-400">

        Calculate your monthly carbon footprint

      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">

        <div className="rounded-3xl bg-white/5 p-8">

          <label>

            Daily Travel (km)

          </label>

          <input

            type="number"

            value={transport}

            onChange={(e) =>

              setTransport(

                Number(e.target.value)

              )

            }

            className="mt-2 mb-6 w-full rounded-xl bg-slate-900 p-4"

          />

          <label>

            Electricity (units/month)

          </label>

          <input

            type="number"

            value={electricity}

            onChange={(e) =>

              setElectricity(

                Number(e.target.value)

              )

            }

            className="mt-2 mb-6 w-full rounded-xl bg-slate-900 p-4"

          />

          <label>

            Flights/month

          </label>

          <input

            type="number"

            value={flights}

            onChange={(e) =>

              setFlights(

                Number(e.target.value)

              )

            }

            className="mt-2 mb-6 w-full rounded-xl bg-slate-900 p-4"

          />

          <label>

            Diet

          </label>

          <select

            value={diet}

            onChange={(e) =>

              setDiet(

                e.target.value as any

              )

            }

            className="mt-2 w-full rounded-xl bg-slate-900 p-4"

          >

            <option value="veg">

              Vegetarian

            </option>

            <option value="mixed">

              Mixed

            </option>

            <option value="nonveg">

              Non Vegetarian

            </option>

          </select>

          <button

            onClick={calculate}

            className="mt-8 w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 p-4 font-bold text-slate-900"

          >

            Calculate

          </button>

        </div>

        {result && (

          <CarbonResultCard

            result={result}

          />

        )}

      </div>

    </div>

  );

}