"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { AnimatePresence, motion } from "framer-motion";

import {
  Leaf,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  Bot,
  Users,
  LogOut,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
const navItems = [
  {
    name: "Mission",
    href: "/about",
  },
  {
    name: "Why Carbon?",
    href: "/why-carbon",
  },
  {
    name: "Awareness",
    href: "/awareness",
  },
  {
    name: "Community",
    href: "/community",
  },
];
export default function Navbar() {

  const pathname = usePathname();

  const { user, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 30);

    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 transition hover:opacity-90"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-900 shadow-lg shadow-emerald-500/20">
              <Leaf size={20} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">Verdant</h1>
              <p className="-mt-1 text-xs text-slate-400">
                Shape Tomorrow
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">

  {navItems.map((item) => (

    <Link
      key={item.name}
      href={item.href}
      className={`relative text-sm transition

      ${
        pathname === item.href

          ? "text-emerald-400"

          : "text-slate-300 hover:text-white"

      }`}
    >

      {item.name}

      {pathname === item.href && (

        <motion.div

          layoutId="navbar"

          className="absolute -bottom-2 left-0 h-[2px] w-full bg-emerald-400"

        />

      )}

    </Link>

  ))}

  {user && (

    <Link

      href="/dashboard"

      className={`rounded-full px-5 py-2 text-sm font-semibold transition

      ${
        pathname === "/dashboard"

          ? "bg-emerald-500 text-slate-900"

          : "bg-white/5 text-white hover:bg-white/10"

      }`}

    >

      Dashboard

    </Link>

  )}

</div>
  <div className="hidden items-center gap-4 lg:flex">

  {!user ? (

    <>

      <Link
        href="/login"
        className="text-sm text-slate-300 transition hover:text-white"
      >
        Login
      </Link>

      <Link
        href="/signup"
        className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:scale-105"
      >
        Get Started

        <ArrowRight
          size={16}
          className="transition group-hover:translate-x-1"
        />

      </Link>

    </>

  ) : (

    <div className="relative">

      <button

        onClick={() =>

          setDropdownOpen(!dropdownOpen)

        }

        className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-2 transition hover:bg-white/10"

      >

        <img

          src={
            user.photoURL ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(
              user.displayName || "Verdant"
            )}`
          }

          alt="avatar"

          className="h-10 w-10 rounded-full object-cover"

        />

        <div className="text-left">

          <p className="max-w-[140px] truncate text-sm font-semibold">

            {user.displayName || "Verdant User"}

          </p>

          <p className="max-w-[140px] truncate text-xs text-slate-400">

            {user.email}

          </p>

        </div>

        <ChevronDown

          size={18}

          className={`transition ${
            dropdownOpen ? "rotate-180" : ""
          }`}

        />

      </button>
<AnimatePresence>

  {dropdownOpen && (

    <motion.div

      initial={{
        opacity: 0,
        y: 15,
        scale: 0.96,
      }}

      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}

      exit={{
        opacity: 0,
        y: 15,
        scale: 0.96,
      }}

      transition={{
        duration: 0.2,
      }}

      className="absolute right-0 mt-4 w-72 overflow-hidden rounded-3xl border border-white/10 bg-[#08111f] shadow-2xl backdrop-blur-xl"

    >

      <div className="border-b border-white/10 p-5">

        <div className="flex items-center gap-4">

          <img

            src={
              user.photoURL ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user.displayName || "Verdant"
              )}`
            }

            className="h-14 w-14 rounded-full"

            alt="avatar"

          />

          <div>

            <h3 className="font-bold">

              {user.displayName || "Verdant User"}

            </h3>

            <p className="text-xs text-slate-400">

              {user.email}

            </p>

          </div>

        </div>

      </div>
      <div className="p-3">

  <Link

    href="/dashboard"

    className="flex items-center gap-3 rounded-2xl p-4 transition hover:bg-white/5"

  >

    <LayoutDashboard size={18} />

    Dashboard

  </Link>

  <Link

    href="/carbon"

    className="mt-1 flex items-center gap-3 rounded-2xl p-4 transition hover:bg-white/5"

  >

    🌱

    Carbon Calculator

  </Link>

  <Link

    href="/ai-agent"

    className="mt-1 flex items-center gap-3 rounded-2xl p-4 transition hover:bg-white/5"

  >

    <Bot size={18} />

    AI Coach

  </Link>

  <Link

    href="/community"

    className="mt-1 flex items-center gap-3 rounded-2xl p-4 transition hover:bg-white/5"

  >

    <Users size={18} />

    Community

  </Link>

  <button

    onClick={logout}

    className="mt-3 flex w-full items-center gap-3 rounded-2xl p-4 text-red-400 transition hover:bg-red-500/10"

  >

    <LogOut size={18} />

    Logout

  </button>

</div>

</motion.div>

)}

</AnimatePresence>

</div>

)}

</div>
          <button
            onClick={() => setMobileOpen(true)}
            className="text-white lg:hidden"
          >
            <Menu />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
  {mobileOpen && (
    <motion.div
      initial={{
        opacity: 0,
        x: 300,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      exit={{
        opacity: 0,
        x: 300,
      }}
      transition={{
        duration: 0.3,
      }}
      className="fixed inset-0 z-[100] bg-slate-950"
    >
      {/* Header */}

      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-900">

            <Leaf size={20} />

          </div>

          <span className="text-xl font-bold">

            Verdant

          </span>

        </div>

        <button
          onClick={() => setMobileOpen(false)}
        >
          <X size={26} />
        </button>

      </div>

      {/* User */}

      {user && (

        <div className="border-b border-white/10 p-6">

          <div className="flex items-center gap-4">

            <img

              src={
                user.photoURL ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user.displayName || "Verdant"
                )}`
              }

              className="h-14 w-14 rounded-full"

              alt="avatar"

            />

            <div>

              <h3 className="font-bold">

                {user.displayName || "Verdant User"}

              </h3>

              <p className="text-sm text-slate-400">

                {user.email}

              </p>

            </div>

          </div>

        </div>

      )}

      {/* Navigation */}

      <div className="flex flex-col p-6">

        {navItems.map((item) => (

          <Link

            key={item.name}

            href={item.href}

            onClick={() => setMobileOpen(false)}

            className={`rounded-2xl px-5 py-4 text-lg transition

            ${
              pathname === item.href

                ? "bg-emerald-500 text-slate-900"

                : "text-slate-300 hover:bg-white/5"

            }`}

          >

            {item.name}

          </Link>

        ))}

        {user && (

          <>

            <Link

              href="/dashboard"

              onClick={() => setMobileOpen(false)}

              className="mt-3 rounded-2xl bg-white/5 px-5 py-4"

            >

              📊 Dashboard

            </Link>

            <Link

              href="/carbon"

              onClick={() => setMobileOpen(false)}

              className="mt-3 rounded-2xl bg-white/5 px-5 py-4"

            >

              🌱 Carbon Calculator

            </Link>

            <Link

              href="/ai-agent"

              onClick={() => setMobileOpen(false)}

              className="mt-3 rounded-2xl bg-white/5 px-5 py-4"

            >

              🤖 AI Coach

            </Link>

            <button

              onClick={async () => {

                await logout();

                setMobileOpen(false);

              }}

              className="mt-6 rounded-2xl bg-red-500/10 px-5 py-4 text-left text-red-400"

            >

              🚪 Logout

            </button>

          </>

        )}

        {!user && (

          <>

            <Link

              href="/login"

              onClick={() => setMobileOpen(false)}

              className="mt-8 rounded-2xl border border-white/10 px-5 py-4 text-center"

            >

              Login

            </Link>

            <Link

              href="/signup"

              onClick={() => setMobileOpen(false)}

              className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-4 text-center font-bold text-slate-900"

            >

              Get Started

            </Link>

          </>

        )}

      </div>

    </motion.div>
  )}
</AnimatePresence>
    </>
  );
}