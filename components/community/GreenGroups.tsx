"use client";

import { motion } from "framer-motion";
import {
  Users,
  Trees,
  School,
  Building2,
  Globe2,
  ArrowRight,
  UserPlus,
} from "lucide-react";

const groups = [
  {
    icon: School,
    title: "University Green Club",
    members: "1,248 Members",
    impact: "48 Tonnes CO₂ Saved",
    description:
      "Students completing weekly sustainability missions together.",
    color: "from-emerald-400 to-green-500",
  },
  {
    icon: Building2,
    title: "Corporate Sustainability",
    members: "856 Members",
    impact: "82 Tonnes CO₂ Saved",
    description:
      "Organizations building greener workplaces and daily habits.",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Globe2,
    title: "Global Climate Network",
    members: "12,482 Members",
    impact: "540 Tonnes CO₂ Saved",
    description:
      "People from around the world creating collective climate impact.",
    color: "from-purple-400 to-cyan-400",
  },
];

export default function GreenGroups() {
  return (
    <section className="relative overflow-hidden bg-[#07101d] py-32">

      <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[180px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300">

            Green Communities

          </span>

          <h2 className="mt-8 text-5xl font-black md:text-7xl">

            Find your

            <br />

            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-green-300 bg-clip-text text-transparent">

              climate tribe.
            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-400">

            Collaborate with students, professionals and
            environmental enthusiasts working toward the
            same sustainable future.

          </p>

        </div>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">

          {groups.map((group, index) => {

            const Icon = group.icon;

            return (

              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${group.color}`}
                >

                  <Icon
                    size={30}
                    className="text-slate-900"
                  />

                </div>

                <h3 className="mt-8 text-3xl font-black">

                  {group.title}

                </h3>

                <p className="mt-6 leading-8 text-slate-400">

                  {group.description}

                </p>

                <div className="mt-10 space-y-5">

                  <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                      Members

                    </span>

                    <span className="font-bold text-cyan-400">

                      {group.members}

                    </span>

                  </div>

                  <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                      Community Impact

                    </span>

                    <span className="font-bold text-emerald-400">

                      {group.impact}

                    </span>

                  </div>

                </div>

                <button className="group mt-10 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-900 transition hover:scale-[1.02]">

                  <UserPlus size={18} />

                  Join Group

                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />

                </button>

              </motion.div>

            );

          })}

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 rounded-[40px] border border-white/10 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-12"
        >

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <Users
                size={52}
                className="text-emerald-400"
              />

              <h2 className="mt-8 text-5xl font-black">

                Start Your

                <br />

                Own Green Group

              </h2>

              <p className="mt-8 text-xl leading-10 text-slate-300">

                Create a sustainability community for
                your college, company or neighborhood
                and complete challenges together.

              </p>

            </div>

            <div className="flex justify-center">

              <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center">

                <Trees
                  size={56}
                  className="mx-auto text-green-400"
                />

                <h3 className="mt-8 text-5xl font-black">

                  320+

                </h3>

                <p className="mt-3 text-slate-400">

                  Active Green Groups

                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}