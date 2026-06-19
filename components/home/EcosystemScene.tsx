"use client";

import { motion } from "framer-motion";
import {
  Trees,
  Home,
  Bird,
  Sun,
  Cloud,
  Waves,
} from "lucide-react";

const treePositions = [
  { left: "10%", top: "55%" },
  { left: "20%", top: "42%" },
  { left: "35%", top: "60%" },
  { left: "50%", top: "35%" },
  { left: "65%", top: "58%" },
  { left: "78%", top: "45%" },
  { left: "88%", top: "62%" },
];

const butterflyPositions = [
  { left: "22%", top: "28%" },
  { left: "58%", top: "18%" },
  { left: "76%", top: "34%" },
];

export default function EcosystemScene() {
  return (
    <motion.div
      whileHover={{
        scale: 1.01,
      }}
      className="relative h-[650px] overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-b from-sky-950 via-[#081321] to-[#0b2218]"
    >
      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_top,rgba(34,197,94,.15),transparent_60%)]" />

      </div>

      {/* Sun */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute right-24 top-14"
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-yellow-300 shadow-[0_0_80px_rgba(253,224,71,.6)]">

          <Sun
            size={50}
            className="text-yellow-700"
          />

        </div>
      </motion.div>

      {/* Clouds */}

      <motion.div
        animate={{
          x: [0, 60, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
        }}
        className="absolute left-20 top-20 text-white/60"
      >
        <Cloud size={70} />
      </motion.div>

      <motion.div
        animate={{
          x: [0, -80, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 22,
        }}
        className="absolute right-44 top-32 text-white/40"
      >
        <Cloud size={50} />
      </motion.div>

      {/* River */}

      <motion.div
        animate={{
          opacity: [.8, 1, .8],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="absolute bottom-20 left-0 h-24 w-full bg-gradient-to-r from-cyan-500/60 via-sky-400/70 to-cyan-500/60 blur-sm"
      />

      <div className="absolute bottom-24 left-0 flex w-full justify-center">

        <Waves
          size={100}
          className="text-cyan-200/70"
        />

      </div>

      {/* Ground */}

      <div className="absolute bottom-0 h-40 w-full bg-gradient-to-b from-green-800 to-green-950" />

      {/* Trees */}

      {treePositions.map((tree, index) => (

        <motion.div
          key={index}
          initial={{
            scale: 0,
          }}
          whileInView={{
            scale: 1,
          }}
          transition={{
            delay: index * .1,
          }}
          whileHover={{
            scale: 1.2,
            y: -8,
          }}
          className="absolute cursor-pointer"
          style={{
            left: tree.left,
            top: tree.top,
          }}
        >

          <Trees
            size={55}
            className="text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,.4)]"
          />

        </motion.div>

      ))}

      {/* House */}

      <motion.div
        whileHover={{
          scale: 1.15,
        }}
        className="absolute bottom-40 left-1/2 -translate-x-1/2 cursor-pointer"
      >

        <div className="rounded-3xl bg-white/10 p-5 backdrop-blur-xl">

          <Home
            size={55}
            className="text-orange-300"
          />

        </div>

      </motion.div>

      {/* Butterflies */}

      {butterflyPositions.map((item, index) => (

        <motion.div
          key={index}
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + index,
          }}
          className="absolute"
          style={{
            left: item.left,
            top: item.top,
          }}
        >

          <Bird
            size={28}
            className="text-pink-300"
          />

        </motion.div>

      ))}

      {/* Floating XP */}

      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute left-16 top-16 rounded-full bg-emerald-400 px-6 py-3 font-bold text-slate-900 shadow-xl"
      >

        +50 XP

      </motion.div>

      {/* Floating Tree Reward */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="absolute right-20 bottom-44 rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-900 shadow-xl"
      >

        🌳 +1 Tree

      </motion.div>

      {/* Bottom Stats */}

      <div className="absolute bottom-6 left-1/2 flex w-[90%] -translate-x-1/2 justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <div>

          <p className="text-sm text-slate-400">

            Biodiversity

          </p>

          <h3 className="mt-2 text-2xl font-black">

            Excellent

          </h3>

        </div>

        <div>

          <p className="text-sm text-slate-400">

            Water Quality

          </p>

          <h3 className="mt-2 text-2xl font-black text-cyan-300">

            94%

          </h3>

        </div>

        <div>

          <p className="text-sm text-slate-400">

            Wildlife

          </p>

          <h3 className="mt-2 text-2xl font-black text-emerald-400">

            +16

          </h3>

        </div>

      </div>

    </motion.div>
  );
}