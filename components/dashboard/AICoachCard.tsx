"use client";

// components/dashboard/AICoachCard.tsx
// Compact sidebar version of the AI coach chat.
// The full expanded chat lives in AIInsights (main column).

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, Send, Sparkles } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function AICoachCard() {
  const { coachMessages, sendCoachMessage, profile } = useDashboard();
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [coachMessages]);

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    sendCoachMessage(text);
    setDraft("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/5 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400">
          <Brain size={20} className="text-slate-900" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-sm font-bold">Verdant AI Coach</h3>
          <p className="text-xs text-emerald-400">● Online &amp; learning</p>
        </div>
        <Sparkles size={16} className="ml-auto text-yellow-400" aria-hidden="true" />
      </div>

      {/* Messages */}
      <div className="mt-4 flex max-h-56 flex-col gap-3 overflow-y-auto pr-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {coachMessages.slice(-5).map((msg) => (
          <div
            key={msg.id}
            className={`rounded-2xl px-4 py-3 text-xs leading-6 ${
              msg.from === "ai"
                ? "rounded-bl-sm bg-emerald-500/10 text-slate-300"
                : "ml-auto rounded-br-sm bg-white/10 text-slate-300"
            } max-w-[90%]`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={`Ask your coach, ${profile.name.split(" ")[0]}…`}
          className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:border-emerald-400/40 focus:outline-none"
        />
        <button
          type="button"
          onClick={handleSend}
          aria-label="Send message"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-900 transition hover:scale-110"
        >
          <Send size={14} />
        </button>
      </div>
    </motion.div>
  );
}