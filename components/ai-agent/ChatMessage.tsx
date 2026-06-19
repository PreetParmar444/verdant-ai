"use client";

import { ChatMessage as MessageType, AIResponse } from "@/types/ai";
import AIResponseCard from "./AIResponseCard";
import { User, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  message: MessageType;
}

export default function ChatMessage({ message }: Props) {
  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-end"
      >
        <div className="flex max-w-3xl gap-4">

          <div className="rounded-3xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 p-6">

            <p className="leading-8 text-white">

              {message.content as string}

            </p>

          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500">

            <User size={20} className="text-slate-900" />

          </div>

        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex gap-5"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400">

        <Sparkles size={22} className="text-slate-900" />

      </div>

      <div className="flex-1">

        <AIResponseCard
          data={message.content as AIResponse}
        />

      </div>
    </motion.div>
  );
}