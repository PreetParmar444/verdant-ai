"use client";

import { useState } from "react";

export default function RealChat() {

  const [question, setQuestion] = useState("");

  const [loading, setLoading] = useState(false);

  const [answer, setAnswer] = useState("");

  async function askAI() {

    if (!question) return;

    setLoading(true);

    try {

      const res = await fetch("/api/chat", {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

        },

        body: JSON.stringify({

          message: question,

        }),

      });

      const data = await res.json();

      setAnswer(data.response);

    } catch {

      setAnswer("Something went wrong.");

    }

    setLoading(false);

  }

  return (

    <section className="py-20">

      <div className="mx-auto max-w-4xl px-6">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

          <h2 className="mb-8 text-4xl font-bold">

            Verdant AI

          </h2>

          <textarea

            value={question}

            onChange={(e) => setQuestion(e.target.value)}

            placeholder="Ask anything about sustainability..."

            className="h-40 w-full rounded-2xl bg-slate-900 p-6 outline-none"

          />

          <button

            onClick={askAI}

            className="mt-6 rounded-full bg-emerald-400 px-8 py-4 font-bold text-slate-900"

          >

            {loading ? "Thinking..." : "Ask AI"}

          </button>

          {answer && (

            <pre className="mt-10 whitespace-pre-wrap rounded-2xl bg-slate-900 p-6">

              {answer}

            </pre>

          )}

        </div>

      </div>

    </section>

  );

}