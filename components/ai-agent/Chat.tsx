"use client";

import { useEffect, useRef } from "react";

import useChat from "@/hooks/useChat";
import { generateSuggestions } from "@/lib/agent";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import EmptyState from "./EmptyState";
import LoadingBubble from "./LoadingBubble";

export default function Chat() {

  const {

    messages,

    loading,

    sendMessage,

    clearChat,

  } = useChat();

  const bottomRef = useRef<HTMLDivElement>(null);

  const suggestions = generateSuggestions();

  useEffect(() => {

    bottomRef.current?.scrollIntoView({

      behavior: "smooth",

    });

  }, [

    messages,

    loading,

  ]);

  return (

    <section className="min-h-screen bg-[#040816] text-white">

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-10">

        {/* Header */}

        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-5xl font-black">

              🌱 Verdant AI

            </h1>

            <p className="mt-3 text-slate-400">

              Your personal sustainability assistant powered by AI

            </p>

          </div>

          <button

            onClick={clearChat}

            className="rounded-full border border-red-500/20 bg-red-500/10 px-6 py-3 text-red-400 transition hover:bg-red-500/20"

          >

            Clear Chat

          </button>

        </div>

        {/* Empty State */}

        {messages.length === 0 && (

          <EmptyState

            suggestions={suggestions}

            onSelect={sendMessage}

          />

        )}

        {/* Chat */}

        {messages.length > 0 && (

          <div className="flex-1 space-y-8">

            {messages.map((message) => (

              <ChatMessage

                key={message.id}

                message={message}

              />

            ))}

            {loading && (

              <LoadingBubble />

            )}

            <div ref={bottomRef} />

          </div>

        )}

        {/* Input */}

        <ChatInput

          onSend={sendMessage}

          loading={loading}

        />

      </div>

    </section>

  );

}