"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Aarav Shah",
    role: "Engineering Student",
    image: "🧑🏻‍💻",
    quote:
      "I stopped looking at carbon numbers and started thinking about my daily choices. The ecosystem feature made sustainability addictive.",
  },
  {
    name: "Priya Mehta",
    role: "Product Designer",
    image: "👩🏻‍🎨",
    quote:
      "Instead of guilt, Verdant gives motivation. Every action instantly transforms my virtual world and keeps me coming back.",
  },
  {
    name: "Rahul Patel",
    role: "Software Engineer",
    image: "👨🏻‍💼",
    quote:
      "The AI coach and community challenges turned climate awareness into a habit instead of another forgotten app.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#040816] py-36">

      <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[5px] text-cyan-400">

            Loved by Changemakers

          </p>

          <h2 className="mx-auto max-w-5xl text-5xl font-black leading-tight md:text-6xl">

            Awareness becomes

            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">

              {" "}action.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-400">

            Thousands of students, professionals and communities
            are already building a greener future together.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {testimonials.map((user, index) => (

            <motion.div
              key={user.name}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
            >

              <Quote
                size={34}
                className="text-emerald-400"
              />

              <p className="mt-8 text-lg leading-9 text-slate-300">

                "{user.quote}"

              </p>

              <div className="mt-10 flex">

                {[1, 2, 3, 4, 5].map((star) => (

                  <Star
                    key={star}
                    size={18}
                    fill="#fde047"
                    className="text-yellow-300"
                  />

                ))}

              </div>

              <div className="mt-10 flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-3xl">

                  {user.image}

                </div>

                <div>

                  <h4 className="font-bold">

                    {user.name}

                  </h4>

                  <p className="text-slate-400">

                    {user.role}

                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}