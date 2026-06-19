"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 30 });

export default function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {particles.map((_, index) => {

        const left = (index * 97) % 100;
        const top = (index * 37) % 100;
        const duration = 4 + (index % 5);

        return (
          <motion.div
            key={index}
            className="absolute h-2 w-2 rounded-full bg-emerald-400/30"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
            animate={{
              y: [-15, 15, -15],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

    </div>
  );
}