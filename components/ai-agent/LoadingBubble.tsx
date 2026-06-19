"use client";

export default function LoadingBubble() {

  return (

    <div className="max-w-md rounded-3xl border border-white/10 bg-white/5 p-6">

      <div className="flex gap-3">

        <div className="h-3 w-3 animate-bounce rounded-full bg-emerald-400" />

        <div className="h-3 w-3 animate-bounce rounded-full bg-cyan-400 delay-100" />

        <div className="h-3 w-3 animate-bounce rounded-full bg-green-400 delay-200" />

      </div>

    </div>

  );

}