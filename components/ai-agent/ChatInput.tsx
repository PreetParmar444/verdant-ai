"use client";

import { useState } from "react";

import {

  ArrowUp,

} from "lucide-react";

interface Props {

  onSend: (message: string) => void;

  loading: boolean;

}

export default function ChatInput({

  onSend,

  loading,

}: Props) {

  const [input, setInput] = useState("");

  function handleSend() {

    if (!input.trim()) return;

    onSend(input);

    setInput("");

  }

  return (

    <div className="sticky bottom-8 mt-10">

      <div className="flex rounded-3xl border border-white/10 bg-slate-900/80 p-3 backdrop-blur-xl">

        <input

          value={input}

          onChange={(e) =>

            setInput(e.target.value)

          }

          onKeyDown={(e) => {

            if (e.key === "Enter") {

              handleSend();

            }

          }}

          placeholder="Ask Verdant AI..."

          className="flex-1 bg-transparent px-6 py-4 outline-none"

        />

        <button

          disabled={loading}

          onClick={handleSend}

          className="rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 p-4 text-slate-900 disabled:opacity-50"

        >

          <ArrowUp size={20} />

        </button>

      </div>

    </div>

  );

}