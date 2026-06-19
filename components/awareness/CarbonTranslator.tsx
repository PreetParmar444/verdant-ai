"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Car,
  TreePine,
  Plane,
  Beef,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

export default function CarbonTranslator() {
  const [carbon, setCarbon] = useState(6);

  const data = useMemo(() => {
    return {
      phones: Math.round(carbon * 71),
      car: Math.round(carbon * 5.5),
      tree: Math.round(carbon * 16),
      flight: Math.round(carbon * 2.8),
      beef: (carbon / 1.35).toFixed(1),
    };
  }, [carbon]);

  const cards = [
    {
      icon: Smartphone,
      value: `${data.phones}`,
      title: "Phone Charges",
      color: "from-cyan-400 to-blue-500",
    },
    {
      icon: Car,
      value: `${data.car} km`,
      title: "Petrol Driving",
      color: "from-orange-400 to-red-500",
    },
    {
      icon: TreePine,
      value: `${data.tree} Days`,
      title: "One Tree Absorbs",
      color: "from-emerald-400 to-green-500",
    },
    {
      icon: Plane,
      value: `${data.flight} mins`,
      title: "Flight Time",
      color: "from-purple-400 to-indigo-500",
    },
    {
      icon: Beef,
      value: `${data.beef} kg`,
      title: "Beef Equivalent",
      color: "from-yellow-400 to-orange-500",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

            <Sparkles size={15} />

            Carbon Translator

          </div>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Carbon is just

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              another story.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Slide the carbon value and instantly see
            what it actually means in everyday life.

          </p>

        </div>

        {/* Slider */}

        <div className="mx-auto mt-20 max-w-3xl rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

          <div className="flex items-center justify-between">

            <h3 className="text-xl font-bold">

              Today's Carbon

            </h3>

            <span className="text-5xl font-black text-emerald-400">

              {carbon} kg

            </span>

          </div>

          <input
            type="range"
            min={1}
            max={20}
            value={carbon}
            onChange={(e) => setCarbon(Number(e.target.value))}
            className="mt-10 h-3 w-full cursor-pointer accent-emerald-400"
          />

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-5">

          {cards.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * .1,
                }}
                viewport={{
                  once: true,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-[30px] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
              >

                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
                >

                  <Icon
                    size={30}
                    className="text-slate-900"
                  />

                </div>

                <h3 className="mt-8 text-4xl font-black">

                  {item.value}

                </h3>

                <p className="mt-4 text-slate-400">

                  {item.title}

                </p>

              </motion.div>

            );

          })}

        </div>

        {/* Story */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mx-auto mt-24 max-w-5xl rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"
        >

          <h3 className="text-4xl font-black">

            🌿 Your Carbon Story

          </h3>

          <p className="mt-8 text-2xl leading-10 text-slate-300">

            Producing

            <span className="font-black text-emerald-400">

              {" "} {carbon} kg CO₂

            </span>

            is like driving

            <span className="font-black text-cyan-400">

              {" "} {data.car} km

            </span>

            in a petrol car while a single tree
            would spend

            <span className="font-black text-green-400">

              {" "} {data.tree} days

            </span>

            removing the same carbon from the atmosphere.

          </p>

        </motion.div>

      </div>

    </section>
  );
}