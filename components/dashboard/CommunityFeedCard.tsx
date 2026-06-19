"use client";

// components/dashboard/CommunityFeedCard.tsx

import { motion } from "framer-motion";
import { Heart, Users } from "lucide-react";
import Link from "next/link";
import { useDashboard } from "@/context/DashboardContext";

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

const AVATAR_COLORS = [
  "from-emerald-400 to-cyan-400",
  "from-cyan-400 to-blue-400",
  "from-purple-400 to-pink-400",
  "from-yellow-400 to-orange-400",
  "from-rose-400 to-red-400",
];

export default function CommunityFeedCard() {
  const { feed, likeFeedItem } = useDashboard();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-400">
            <Users size={20} className="text-slate-900" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold">Community Feed</h3>
            <p className="text-xs text-slate-500">What your city is doing</p>
          </div>
        </div>
        <Link
          href="/community"
          className="text-xs font-semibold text-emerald-400 transition hover:text-emerald-300"
        >
          See all →
        </Link>
      </div>

      {/* Feed items */}
      <ul className="mt-4 space-y-4">
        {feed.slice(0, 4).map((item, index) => (
          <li key={item.id} className="flex items-start gap-3">
            {/* Avatar */}
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-slate-900 ${
                AVATAR_COLORS[index % AVATAR_COLORS.length]
              }`}
              aria-hidden="true"
            >
              {item.avatarInitials}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-xs leading-5 text-slate-300">
                <span className="font-semibold text-white">{item.userName}</span>{" "}
                {item.text}
              </p>
              <div className="mt-1 flex items-center gap-3">
                <span className="text-xs text-slate-600">
                  {formatTime(item.timestamp)}
                </span>
                <button
                  type="button"
                  onClick={() => likeFeedItem(item.id)}
                  aria-label={`Like ${item.userName}'s post`}
                  className="flex items-center gap-1 text-xs text-slate-500 transition hover:text-rose-400"
                >
                  <Heart size={12} />
                  <span>{item.likesCount}</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {feed.length === 0 && (
        <p className="mt-4 text-xs text-slate-500">
          No activity yet — be the first to log a sustainable action today!
        </p>
      )}
    </motion.div>
  );
}