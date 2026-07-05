"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReviewState, sm2 } from "@/lib/srs";
import { Icon } from "@/components/ui/Icons";

interface Card {
  id: string; front: string; back: string;
  intervalDays: number; ease: number; reps: number;
}

export function FlashcardsClient({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [direction, setDirection] = useState(0);
  const [results, setResults] = useState<number[]>([]);

  if (cards.length === 0) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-white border border-zinc-200 rounded-3xl p-16 text-center shadow-sm">
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🎉</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-900 mb-2">All caught up!</h2>
          <p className="text-zinc-500 text-sm">
            No flashcards due today. Come back tomorrow or enroll in more courses to build your vocabulary.
          </p>
        </div>
      </div>
    );
  }

  if (done) {
    const avgQuality = results.length > 0 ? Math.round((results.reduce((a, b) => a + b, 0) / results.length) * 20) : 0;
    return (
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border border-zinc-200 rounded-3xl p-10 text-center shadow-sm"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-2xl font-extrabold text-zinc-900 mb-2">Session Complete!</h2>
          <p className="text-zinc-500 mb-2">You reviewed {cards.length} cards</p>

          <div className="flex justify-center gap-4 mb-8 mt-4">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-zinc-900">{cards.length}</p>
              <p className="text-xs text-zinc-500">Reviewed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-teal-600">{avgQuality}%</p>
              <p className="text-xs text-zinc-500">Recall</p>
            </div>
          </div>

          <button
            onClick={() => { setIndex(0); setRevealed(false); setDone(false); setResults([]); }}
            className="bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20 active:scale-[0.98]"
          >
            Review Again
          </button>
        </motion.div>
      </div>
    );
  }

  const card = cards[index];

  const handleRate = async (quality: number) => {
    const state: ReviewState = { intervalDays: card.intervalDays, ease: card.ease, reps: card.reps };
    const updated = sm2(state, quality);
    setResults((prev) => [...prev, quality]);

    await fetch("/api/flashcards/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId: card.id, ...updated }),
    });

    if (index + 1 >= cards.length) {
      setDone(true);
    } else {
      setDirection(1);
      setRevealed(false);
      setTimeout(() => { setIndex(index + 1); setDirection(0); }, 150);
    }
  };

  const ratings = [
    { label: "Again", quality: 0, desc: "1d", style: "bg-red-50 hover:bg-red-100 text-red-600 border-red-200" },
    { label: "Hard", quality: 2, desc: "6d", style: "bg-orange-50 hover:bg-orange-100 text-orange-600 border-orange-200" },
    { label: "Good", quality: 3, desc: `${Math.round(card.intervalDays * card.ease)}d`, style: "bg-teal-50 hover:bg-teal-100 text-teal-600 border-teal-200" },
    { label: "Easy", quality: 5, desc: `${Math.round(card.intervalDays * card.ease * 1.5)}d`, style: "bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border-emerald-200" },
  ];

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress + stats */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex-1 h-2 bg-zinc-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-teal-500 rounded-full"
            initial={{ width: `${(index / cards.length) * 100}%` }}
            animate={{ width: `${((index + 1) / cards.length) * 100}%` }}
          />
        </div>
        <span className="text-xs text-zinc-500 font-semibold tabular-nums">
          {index + 1}/{cards.length}
        </span>
      </div>

      {/* Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ x: direction * 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -direction * 40, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="mb-6"
        >
          <div
            onClick={() => !revealed && setRevealed(true)}
            className={`relative cursor-pointer select-none ${revealed ? "" : "hover:scale-[1.02]"} transition-transform`}
            style={{ perspective: "1000px" }}
          >
            <motion.div
              animate={{ rotateY: revealed ? 180 : 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="relative w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front */}
              <div
                className={`bg-white border border-zinc-200 rounded-3xl p-16 text-center shadow-sm ${revealed ? "invisible" : ""}`}
                style={{ backfaceVisibility: "hidden" }}
              >
                <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest mb-6">
                  Tap to reveal
                </p>
                <p className="text-5xl font-extrabold text-zinc-900 tracking-tight">{card.front}</p>
                <p className="text-xs text-zinc-400 mt-4">
                  Reps: {card.reps} · Interval: {card.intervalDays}d
                </p>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-200 rounded-3xl p-16 text-center"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <p className="text-xs text-teal-600 font-medium uppercase tracking-widest mb-6">
                  Answer
                </p>
                <p className="text-4xl font-extrabold text-teal-700 tracking-tight">
                  {card.back}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Rating buttons */}
      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-4 gap-2"
        >
          {ratings.map(({ label, quality, desc, style }) => (
            <button
              key={label}
              onClick={() => handleRate(quality)}
              className={`${style} font-semibold py-3 rounded-2xl transition-all text-xs border active:scale-95`}
            >
              <div>{label}</div>
              <div className="text-[10px] opacity-60 mt-0.5">{desc}</div>
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
