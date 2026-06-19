"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Trophy, Flame, Leaf } from "lucide-react";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;

  profile: {
    name: string;
    role: string;
    xp: string;
    streak: string;
    carbon: string;
    avatar: string;
  };
}

export default function ProfileModal({
  open,
  onClose,
  profile,
}: ProfileModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-6"
        >
          <motion.div
            initial={{
              y: 50,
              scale: 0.95,
            }}
            animate={{
              y: 0,
              scale: 1,
            }}
            exit={{
              y: 50,
              scale: 0.95,
            }}
            className="w-full max-w-lg rounded-[36px] border border-white/10 bg-[#08111f] p-8"
          >
            <div className="flex justify-between">

              <div className="flex items-center gap-5">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-3xl font-bold text-slate-900">

                  {profile.avatar}

                </div>

                <div>

                  <h2 className="text-4xl font-black">

                    {profile.name}

                  </h2>

                  <p className="mt-2 text-slate-400">

                    {profile.role}

                  </p>

                </div>

              </div>

              <button onClick={onClose}>

                <X />

              </button>

            </div>

            <div className="mt-10 grid grid-cols-3 gap-5">

              <div className="rounded-2xl bg-white/5 p-5">

                <Trophy className="text-yellow-400" />

                <p className="mt-4 text-slate-400">

                  XP

                </p>

                <h3 className="mt-2 text-2xl font-bold">

                  {profile.xp}

                </h3>

              </div>

              <div className="rounded-2xl bg-white/5 p-5">

                <Flame className="text-orange-400" />

                <p className="mt-4 text-slate-400">

                  Streak

                </p>

                <h3 className="mt-2 text-2xl font-bold">

                  {profile.streak}

                </h3>

              </div>

              <div className="rounded-2xl bg-white/5 p-5">

                <Leaf className="text-emerald-400" />

                <p className="mt-4 text-slate-400">

                  Carbon Saved

                </p>

                <h3 className="mt-2 text-2xl font-bold">

                  {profile.carbon}

                </h3>

              </div>

            </div>

            <div className="mt-10 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-6">

              <h3 className="text-xl font-bold">

                Achievements

              </h3>

              <div className="mt-5 flex gap-4 text-3xl">

                🌱 🌍 🏆 ♻️

              </div>

            </div>

            <button
              className="mt-8 w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-900"
            >
              Follow Explorer
            </button>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}