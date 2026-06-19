"use client";

import { useEffect, useState } from "react";

import { ChatMessage, AIResponse } from "@/types/ai";

const STORAGE_KEY = "verdant-ai-chat";

export default function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  /*
  ----------------------------------
  Load Chat History
  ----------------------------------
  */

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  /*
  ----------------------------------
  Save Chat History
  ----------------------------------
  */

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages)
    );
  }, [messages]);

  /*
  ----------------------------------
  Send Message
  ----------------------------------
  */

  async function sendMessage(question: string) {
    if (!question.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
      createdAt: Date.now(),
    };

    const history: ChatMessage[] = [
      ...messages,
      userMessage,
    ];

    setMessages(history);
    setLoading(true);

    try {
      // Read saved carbon profile
      const carbonProfileString = localStorage.getItem(
        "verdant-carbon-profile"
      );

      const carbonProfile = carbonProfileString
        ? JSON.parse(carbonProfileString)
        : null;

      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          messages: history,
          carbonProfile,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      const data: AIResponse = await response.json();

      const aiMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data,
        createdAt: Date.now(),
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);
    } catch (error) {
      console.error("AI Chat Error:", error);
    } finally {
      setLoading(false);
    }
  }

  /*
  ----------------------------------
  Clear Chat
  ----------------------------------
  */

  function clearChat() {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([]);
  }

  return {
    messages,
    loading,
    sendMessage,
    clearChat,
  };
}