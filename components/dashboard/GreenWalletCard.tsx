"use client";

// components/dashboard/GreenWalletCard.tsx

import { motion } from "framer-motion";
import { Coins, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

export default function GreenWalletCard() {
  const { wallet } = useDashboard();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/5 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-400">
          <Wallet size={20} className="text-slate-900" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-sm font-bold">Green Wallet</h3>
          <p className="text-xs text-slate-500">Earn by acting sustainably</p>
        </div>
      </div>

      {/* Balance */}
      <div className="mt-4 flex items-end gap-2">
        <Coins size={22} className="text-yellow-400 mb-0.5" aria-hidden="true" />
        <span className="text-3xl font-black text-yellow-400">
          {wallet.balance.toLocaleString()}
        </span>
        <span className="mb-1 text-sm text-slate-500">green coins</span>
      </div>

      {/* Recent transactions */}
      {wallet.transactions.length > 0 && (
        <ul className="mt-4 space-y-2">
          {wallet.transactions.slice(0, 4).map((tx) => (
            <li
              key={tx.id}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                {tx.amount >= 0 ? (
                  <TrendingUp size={13} className="text-emerald-400" aria-hidden="true" />
                ) : (
                  <TrendingDown size={13} className="text-red-400" aria-hidden="true" />
                )}
                <span className="text-slate-400 truncate max-w-[130px]">
                  {tx.label}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`font-bold ${
                    tx.amount >= 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {tx.amount >= 0 ? "+" : ""}
                  {tx.amount}
                </span>
                <span className="text-slate-600">{formatTime(tx.timestamp)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {wallet.transactions.length === 0 && (
        <p className="mt-4 text-xs text-slate-500">
          Complete missions and challenges to earn your first coins.
        </p>
      )}

      {/* Redeem hint */}
      <div className="mt-4 rounded-xl bg-yellow-400/8 border border-yellow-400/15 p-3">
        <p className="text-xs text-yellow-300/80 leading-5">
          💡 Redeem coins for real-world rewards — plant trees, unlock themes, or donate to climate partners.
        </p>
      </div>
    </motion.div>
  );
}