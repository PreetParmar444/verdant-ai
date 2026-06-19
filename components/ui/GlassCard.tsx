"use client";

import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function GlassCard({
  children,
}: Props) {
  return (
    <div className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl shadow-emerald-500/5">
      {children}
    </div>
  );
}