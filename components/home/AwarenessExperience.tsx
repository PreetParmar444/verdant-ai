"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Smartphone,
  Trees,
  ShowerHead,
  Plane,
  Zap,
} from "lucide-react";

const emissionFactor = 0.18;

export default function AwarenessExperience() {
  const [km, setKm] = useState(50);

  const carbon = useMemo(() => {
    return Number((km * emissionFactor).toFixed(1));
  }, [km]);

  const cards = [
    {
      icon: Smartphone,
      title: `${Math.round(carbon / 0.014)} Charges`,
      subtitle: "Smartphones",
    },
    {
      icon: Trees,
      title: `${Math.ceil(carbon * 2)} Days`,
      subtitle: "Tree absorption",
    },
    {
      icon: ShowerHead,
      title: `${Math.round(carbon / 0.11)} Showers`,
      subtitle: "Hot water",
    },
    {
      icon: Plane,
      title: `${(carbon / 250).toFixed(2)} hrs`,
      subtitle: "Flight equivalent",
    },
  ];

  return (
    <section className="relative bg-[#040816] py-36">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >

          <p className="mb-5 text-center text-sm font-semibold uppercase tracking-[5px] text-emerald-400">

            Awareness Experience

          </p>

          <h2 className="mx-auto max-w-4xl text-center text-5xl font-black leading-tight">

            Carbon isn't invisible anymore.

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-9 text-slate-400">

            Enter a daily activity and watch invisible emissions
            transform into something your brain instantly understands.

          </p>

        </motion.div>

        <div className="mt-20 rounded-[40px] border border-white/10 bg-white/5 p-12 backdrop-blur-xl">

          <div className="flex flex-col items-center justify-center gap-6 lg:flex-row">

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-400/10">

              <Car
                size={40}
                className="text-emerald-400"
              />

            </div>

            <div>

              <p className="text-slate-400">

                I travelled

              </p>

              <div className="mt-3 flex items-center gap-3">

                <input
                  type="range"
                  min={1}
                  max={300}
                  value={km}
                  onChange={(e) =>
                    setKm(Number(e.target.value))
                  }
                  className="w-80"
                />

                <span className="text-4xl font-black">

                  {km}

                </span>

                <span className="text-slate-400">

                  km

                </span>

              </div>

            </div>

          </div>

          <AnimatePresence mode="wait">

            <motion.div
              key={carbon}
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
              }}
              className="mt-20 text-center"
            >

              <p className="text-slate-400">

                Estimated Carbon

              </p>

              <h1 className="mt-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-8xl font-black text-transparent">

                {carbon}

              </h1>

              <p className="mt-3 text-2xl text-slate-300">

                kg CO₂

              </p>

            </motion.div>

          </AnimatePresence>

          <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {cards.map((item) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.subtitle}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  className="rounded-3xl border border-white/10 bg-[#081221] p-8"
                >

                  <Icon
                    className="text-emerald-400"
                    size={34}
                  />

                  <h3 className="mt-8 text-3xl font-black">

                    {item.title}

                  </h3>

                  <p className="mt-2 text-slate-400">

                    {item.subtitle}

                  </p>

                </motion.div>

              );

            })}

          </div>

          <motion.div
            whileHover={{
              scale: 1.01,
            }}
            className="mt-20 rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 p-10"
          >

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/20">

                <Zap className="text-emerald-400" />

              </div>

              <div>

                <p className="text-sm uppercase tracking-[4px] text-emerald-400">

                  AI Insight

                </p>

                <h3 className="mt-2 text-2xl font-bold">

                  One weekly metro ride instead of driving
                  saves nearly 470 kg CO₂ every year.

                </h3>

              </div>

            </div>

          </motion.div>

          <div className="mt-16 flex justify-center">

            <button className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-10 py-5 text-lg font-bold text-slate-900 transition hover:scale-105">

              🌱 I'll Reduce This Tomorrow

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}