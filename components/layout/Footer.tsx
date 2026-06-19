"use client";

import Link from "next/link";
import {
  Globe,
  Mail,
  Heart,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

const product = [
  {
    name: "Awareness",
    href: "/awareness",
  },
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "AI Coach",
    href: "/ai-coach",
  },
  {
    name: "Community",
    href: "/community",
  },
];

const company = [
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Why Carbon?",
    href: "/why-carbon",
  },
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

const socials = [
  {
    name: "GitHub",
    href: "#",
  },
  {
    name: "LinkedIn",
    href: "#",
  },
  {
    name: "Twitter",
    href: "#",
  },
  {
    name: "Instagram",
    href: "#",
  },
];
export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030712]">

      <div className="absolute left-1/2 top-0 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">

        <div className="grid gap-16 lg:grid-cols-4">

          {/* Brand */}

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400">

                <Leaf
                  className="text-slate-900"
                  size={24}
                />

              </div>

              <div>

                <h2 className="text-2xl font-black">

                  Verdant

                </h2>

                <p className="text-xs text-slate-500">

                  Carbon Awareness Platform

                </p>

              </div>

            </div>

            <p className="mt-8 leading-8 text-slate-400">

              Making sustainability visible,
              engaging and habit-forming through
              AI, storytelling and community-driven
              climate action.

            </p>

            <div className="mt-10 flex gap-4">
            {socials.map((item) => (

  <Link
    key={item.name}
    href={item.href}
    className="flex h-12 min-w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-semibold transition hover:scale-110 hover:border-emerald-400/40"
  >
    {item.name}
  </Link>

))}

            </div>

          </div>

          {/* Product */}

          <div>

            <h3 className="text-lg font-bold">

              Product

            </h3>

            <div className="mt-8 space-y-5">

              {product.map((item) => (

                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-2 text-slate-400 transition hover:text-emerald-400"
                >

                  {item.name}

                </Link>

              ))}

            </div>

          </div>

          {/* Company */}

          <div>

            <h3 className="text-lg font-bold">

              Company

            </h3>

            <div className="mt-8 space-y-5">

              {company.map((item) => (

                <Link
                  key={item.name}
                  href={item.href}
                  className="transition text-slate-400 hover:text-cyan-400"
                >

                  {item.name}

                </Link>

              ))}

            </div>

          </div>

          {/* Newsletter */}

          <div>

            <h3 className="text-lg font-bold">

              Stay Updated

            </h3>

            <p className="mt-6 leading-7 text-slate-400">

              Weekly climate insights,
              AI tips and sustainability stories.

            </p>

            <div className="mt-8 flex flex-col gap-4">

              <input
                placeholder="Email address"
                className="rounded-full border border-white/10 bg-white/5 px-6 py-4 outline-none placeholder:text-slate-500 focus:border-emerald-400"
              />

              <button className="group flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-900 transition hover:scale-[1.02]">

                Subscribe

                <ArrowUpRight
                  size={18}
                  className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </button>

            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">

              <Mail size={15} />

              No spam. Only meaningful updates.

            </div>

          </div>

        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 md:flex-row">

          <p className="text-sm text-slate-500">

            © 2025 Verdant. Designed for awareness.
            Built for a better planet.

          </p>

          <div className="flex items-center gap-2 text-sm text-slate-500">

            Built with

            <Heart
              size={15}
              className="fill-red-500 text-red-500"
            />

            for PromptWars Virtual Challenge.

          </div>

        </div>

      </div>

    </footer>
  );
}