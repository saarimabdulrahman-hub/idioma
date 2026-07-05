"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@/components/ui/Icons";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AIAssistant({ language, level, lessonTitle, vocab }: {
  language: string; level: string; lessonTitle: string; vocab: string[];
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm your " + language + " tutor. Ask me about grammar, vocabulary, or let's practice!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
          language, level, lessonTitle, vocab,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply || "Sorry, not available." }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Connection error. Try again." }]);
    }
    setLoading(false);
  };

  return (
    <>
      <button onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white shadow-xl shadow-teal-500/30 flex items-center justify-center transition-all hover:scale-105">
        <span className="text-2xl">🤖</span>
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[500px] bg-white rounded-2xl border border-zinc-200 shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-teal-600 text-white px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span>🤖</span>
              <div><p className="text-sm font-bold">{language} Tutor</p><p className="text-[10px] opacity-80">Level {level} · {lessonTitle}</p></div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-teal-600 text-white rounded-br-md" : "bg-zinc-100 text-zinc-800 rounded-bl-md"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-zinc-100 rounded-2xl rounded-bl-md px-4 py-2.5">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className="border-t border-zinc-200 p-3 flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about grammar, vocabulary, or practice..."
              className="flex-1 h-10 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-teal-400" />
            <button onClick={send} disabled={loading || !input.trim()}
              className="w-10 h-10 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white rounded-xl flex items-center justify-center transition-all shrink-0">
              <Icon name="arrow-right" className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
