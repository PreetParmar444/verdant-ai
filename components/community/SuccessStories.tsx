"use client";
import { useState } from "react";
import StoryModal from "./StoryModal";
import { motion } from "framer-motion";
import {
  Quote,
  Leaf,
  Award,
  TreePine,
  ArrowUpRight,
} from "lucide-react";

const stories = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Student • Ahmedabad",
    carbon: "1.8 Tonnes",
    title: "From Daily Commutes to Daily Cycling",
    description:
      "Sarah replaced short scooter trips with cycling and inspired her family to adopt sustainable habits, reducing emissions while improving health.",
    image: "🌱",
  },
  {
    id: 2,
    name: "David Miller",
    role: "Software Engineer",
    carbon: "2.4 Tonnes",
    title: "A Zero Plastic Lifestyle",
    description:
      "David switched to reusable products and encouraged his office to reduce plastic waste, creating a lasting environmental impact.",
    image: "♻️",
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Teacher",
    carbon: "3.1 Tonnes",
    title: "Teaching Sustainability Every Day",
    description:
      "Emma introduced climate awareness programs in her school and motivated hundreds of students to participate in eco challenges.",
    image: "🌍",
  },
];
export default function SuccessStories() {
  const [selectedStory, setSelectedStory] =
  useState<(typeof stories)[number] | null>(null);
  return (
    <section className="relative overflow-hidden bg-[#040816] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">

            Community Stories

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Real people.

            <br />

            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-300 bg-clip-text text-transparent">

              Real climate impact.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Thousands of people are already making
            sustainability a daily habit.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {stories.map((user, index) => (

            <motion.div
              key={user.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >

              <Quote
                size={34}
                className="text-emerald-400"
              />

              <p className="mt-8 text-lg leading-9 text-slate-300">

                "{user.description}"

              </p>

              <div className="mt-10 flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-xl font-black text-slate-900">

                  {user.image}

                </div>

                <div>

                  <h3 className="text-xl font-bold">

                    {user.name}

                  </h3>

                  <p className="text-slate-500">

                    {user.role}

                  </p>

                </div>

              </div>

              <div className="mt-10 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5">

                <div>

                  <p className="text-sm text-slate-500">

                    Carbon Saved

                  </p>

                  <h3 className="mt-2 text-2xl font-black text-emerald-400">

                    {user.carbon}

                  </h3>

                </div>

                <TreePine
                  size={34}
                  className="text-green-400"
                />

              </div>

              <div className="mt-8 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <Award
                    size={20}
                    className="text-yellow-400"
                  />

                  <span className="font-semibold">

                    {user.title}

                  </span>

                </div>

<button
  onClick={() => setSelectedStory(user)}
  className="group flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 transition hover:bg-white/20 hover:scale-105"
>
  View Story

  <ArrowUpRight
    size={18}
    className="transition group-hover:translate-x-1"
  />

</button>

              </div>

            </motion.div>

          ))}

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 rounded-[40px] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"
        >

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <Leaf
                size={52}
                className="text-emerald-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                Every Story

                <br />

                Inspires Another

              </h2>

            </div>

            <div>

              <p className="text-xl leading-10 text-slate-300">

                More than

                <span className="font-black text-emerald-400">

                  {" "}25,000 members

                </span>

                are actively sharing sustainable habits,
                motivating others and creating a positive
                climate movement across the community.

              </p>

            </div>

          </div>

        </motion.div>

      </div>
<StoryModal
  open={selectedStory !== null}
  onClose={() => setSelectedStory(null)}
  story={{
    name: selectedStory?.name || "",
    role: selectedStory?.role || "",
    carbon: selectedStory?.carbon || "",
    title: selectedStory?.title || "",
    description: selectedStory?.description || "",
  }}
/>
    </section>
  );
}