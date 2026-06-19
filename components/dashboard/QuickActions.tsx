"use client";

import Link from "next/link";

import {
  Bot,
  Calculator,
  Users,
  Trophy,
} from "lucide-react";

const actions = [

  {
    title: "AI Coach",
    icon: Bot,
    href: "/ai-agent",
  },

  {
    title: "Carbon Calculator",
    icon: Calculator,
    href: "/carbon",
  },

  {
    title: "Community",
    icon: Users,
    href: "/community",
  },

  {
    title: "Leaderboard",
    icon: Trophy,
    href: "/leaderboard",
  },

];

export default function QuickActions() {
  return (

    <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <h2 className="mb-8 text-3xl font-black">

        Quick Actions

      </h2>

      <div className="grid grid-cols-2 gap-5">

        {actions.map((item) => {

          const Icon = item.icon;

          return (

            <Link

              key={item.title}

              href={item.href}

              className="group rounded-3xl border border-white/10 bg-[#0c1428] p-6 transition hover:border-emerald-400"

            >

              <Icon

                size={34}

                className="text-emerald-400 transition group-hover:scale-110"

              />

              <h3 className="mt-6 text-lg font-semibold">

                {item.title}

              </h3>

            </Link>

          );

        })}

      </div>

    </div>

  );
}