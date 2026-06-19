"use client";

// components/dashboard/DailyMissionCard.tsx

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Zap } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { getIcon } from "@/lib/icons";

function Countdown({ expiresAt }: { expiresAt: number }) {
  const msLeft = Math.max(0, expiresAt - Date.now());
  const hours = Math.floor(msLeft / 3600000);
  const mins  = Math.floor((msLeft % 3600000) / 60000);
  return (
    <span className="flex items-center gap-1 text-xs text-slate-500">
      <Clock size={11} />
      {hours}h {mins}m left
    </span>
  );
}

export default function DailyMissionCard() {
  const { dailyMissions, completeMission, profile } = useDashboard();

  const totalXP = dailyMissions
    .filter((m) => !m.completed)
    .reduce((s, m) => s + m.xpReward, 0);
  const completedCount = dailyMissions.filter((m) => m.completed).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div>
          <h3 className="text-sm font-bold">Daily Missions</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {completedCount}/{dailyMissions.length} completed
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1">
          <Zap size={12} className="text-yellow-400" aria-hidden="true" />
          <span className="text-xs font-bold text-emerald-400">
            {totalXP} XP left
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-700"
          style={{
            width: `${(completedCount / Math.max(1, dailyMissions.length)) * 100}%`,
          }}
        />
      </div>

      {/* Mission list */}
      <ul className="mt-4 space-y-3">
        {dailyMissions.map((mission) => {
          const Icon = getIcon(mission.icon);
          return (
            <li
              key={mission.id}
              className={`flex items-start gap-3 rounded-2xl border p-3 transition ${
                mission.completed
                  ? "border-emerald-400/20 bg-emerald-500/5 opacity-60"
                  : "border-white/8 bg-white/[0.03] hover:border-white/15"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                  mission.completed
                    ? "bg-emerald-400/20"
                    : "bg-gradient-to-br from-emerald-400 to-cyan-400"
                }`}
              >
                <Icon
                  size={15}
                  className={mission.completed ? "text-emerald-400" : "text-slate-900"}
                  aria-hidden="true"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold leading-5 text-white">
                  {mission.title}
                </p>
                <p className="text-xs text-slate-500 leading-4">
                  {mission.description}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-400">
                    +{mission.xpReward} XP
                  </span>
                  <span className="text-slate-600">·</span>
                  <Countdown expiresAt={mission.expiresAt} />
                </div>
              </div>

              <button
                type="button"
                disabled={mission.completed}
                onClick={() => completeMission(mission.id)}
                aria-label={
                  mission.completed
                    ? `${mission.title} completed`
                    : `Complete ${mission.title}`
                }
                className={`shrink-0 transition ${
                  mission.completed
                    ? "cursor-default text-emerald-400"
                    : "text-slate-600 hover:text-emerald-400"
                }`}
              >
                <CheckCircle2 size={18} />
              </button>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}