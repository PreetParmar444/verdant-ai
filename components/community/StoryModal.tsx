"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Leaf, Award, Calendar } from "lucide-react";

interface StoryModalProps {
  open: boolean;
  onClose: () => void;

  story: {
    name: string;
    role: string;
    carbon: string;
    title: string;
    description: string;
  };
}

export default function StoryModal({
  open,
  onClose,
  story,
}: StoryModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-6"
        >
          <motion.div
            initial={{
              scale: 0.95,
              y: 40,
            }}
            animate={{
              scale: 1,
              y: 0,
            }}
            exit={{
              scale: 0.95,
              y: 40,
            }}
            className="w-full max-w-2xl rounded-[36px] border border-white/10 bg-[#08111f] p-8"
          >
            <div className="flex items-start justify-between">

              <div>

                <h2 className="text-4xl font-black">

                  {story.name}

                </h2>

                <p className="mt-2 text-slate-400">

                  {story.role}

                </p>

              </div>

              <button onClick={onClose}>

                <X />

              </button>

            </div>

            <div className="mt-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 p-6">

              <h3 className="text-2xl font-bold">

                {story.title}

              </h3>

              <p className="mt-5 leading-8 text-slate-300">

                {story.description}

              </p>

            </div>

            <div className="mt-8 grid grid-cols-3 gap-5">

              <div className="rounded-2xl bg-white/5 p-5">

                <Leaf className="text-emerald-400" />

                <p className="mt-4 text-slate-400">

                  Carbon Saved

                </p>

                <h3 className="mt-2 text-2xl font-bold text-emerald-400">

                  {story.carbon}

                </h3>

              </div>

              <div className="rounded-2xl bg-white/5 p-5">

                <Award className="text-yellow-400" />

                <p className="mt-4 text-slate-400">

                  Badge

                </p>

                <h3 className="mt-2 text-xl font-bold">

                  Eco Leader

                </h3>

              </div>

              <div className="rounded-2xl bg-white/5 p-5">

                <Calendar className="text-cyan-400" />

                <p className="mt-4 text-slate-400">

                  Journey

                </p>

                <h3 className="mt-2 text-xl font-bold">

                  6 Months

                </h3>

              </div>

            </div>

            <div className="mt-10 rounded-3xl bg-white/5 p-6">

              <h3 className="text-xl font-bold">

                Key Habits

              </h3>

              <ul className="mt-5 space-y-3 text-slate-300">

                <li>🌱 Sustainable transport</li>

                <li>♻️ Reduced plastic usage</li>

                <li>🥗 Plant-based meals</li>

                <li>💡 Energy conservation</li>

              </ul>

            </div>

            <button
              onClick={onClose}
              className="mt-8 w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-4 font-bold text-slate-900"
            >
              Continue Inspiring
            </button>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}