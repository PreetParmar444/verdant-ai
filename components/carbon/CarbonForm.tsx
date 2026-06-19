"use client";

import { useState } from "react";

export default function CarbonForm({

    onCalculate,

}: any) {

    const [transportKm, setTransport] =

        useState(20);

    const [electricity, setElectricity] =

        useState(100);

    const [flights, setFlights] =

        useState(0);

    const [vegetarian, setVegetarian] =

        useState(true);

    return (

        <div className="space-y-6 rounded-3xl bg-white/5 p-8">

            <input

                type="number"

                value={transportKm}

                onChange={(e) =>

                    setTransport(

                        Number(e.target.value)

                    )

                }

                placeholder="Daily Car KM"

            />

            <input

                type="number"

                value={electricity}

                onChange={(e) =>

                    setElectricity(

                        Number(e.target.value)

                    )

                }

                placeholder="Monthly Electricity Units"

            />

            <input

                type="number"

                value={flights}

                onChange={(e) =>

                    setFlights(

                        Number(e.target.value)

                    )

                }

                placeholder="Flights / Month"

            />

            <label>

                <input

                    type="checkbox"

                    checked={vegetarian}

                    onChange={() =>

                        setVegetarian(

                            !vegetarian

                        )

                    }

                />

                Vegetarian

            </label>

            <button

                onClick={() =>

                    onCalculate({

                        transportKm,

                        electricity,

                        flights,

                        vegetarian,

                    })

                }

            >

                Calculate

            </button>

        </div>

    );

}