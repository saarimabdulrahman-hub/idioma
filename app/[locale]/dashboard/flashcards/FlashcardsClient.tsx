"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReviewState, sm2 } from "@/lib/srs";

interface Card {
  id: string;
  front: string;
  back: string;
  intervalDays: number;
  ease: number;
  reps: number;
}

export function FlashcardsClient({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [direction, setDirection] = useState(0);

  if (cards.length === 0) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="bg-navy-900/60 border border-navy-800/50 rounded-3xl p-16 text-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🎉</span>
          </div>
          <h2 className="text-xl font-bold mb-2">All caught up!</h2>
          <p className="text-slate-400 text-sm">
            No cards due today. Come back tomorrow or add more words from your courses.
          </p>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-navy-900/60 border border-navy-800/50 rounded-3xl p-16 text-center"
        >
          <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-xl font-bold mb-2">Session complete!</h2>
          <p className="text-slate-400 mb-6">You reviewed {cards.length} cards. Great work.</p>
          <button
            onClick={() => { setIndex(0); setRevealed(false); setDone(false); }}
            className="bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 text-sm active:scale-[0.98]"
          >
            Review Again
          </button>
        </motion.div>
      </div>
    );
  }

  const card = cards[index];

  const handleRate = async (quality: number) => {
    const state: ReviewState = {
      intervalDays: card.intervalDays,
      ease: card.ease,
      reps: card.reps,
    };
    const updated = sm2(state, quality);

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
      setTimeout(() => {
        setIndex(index + 1);
        setDirection(0);
      }, 150);
    }
  };

  const ratings = [
    { label: "Again", quality: 0, color: "bg-red-700 hover:bg-red-600 border-red-700" },
    { label: "Hard", quality: 2, color: "bg-orange-700 hover:bg-orange-600 border-orange-700" },
    { label: "Good", quality: 3, color: "bg-emerald-700 hover:bg-emerald-600 border-emerald-700" },
    { label: "Easy", quality: 5, color: "bg-green-700 hover:bg-green-600 border-green-700" },
  ];

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress bar */}
      <div className="flex items-center gap-3 mb-10">
        <div className="flex-1 h-1.5 bg-navy-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-red-500 rounded-full"
            initial={{ width: `${(index / cards.length) * 100}%` }}
            animate={{ width: `${((index + 1) / cards.length) * 100}%` }}
          />
        </div>
        <span className="text-xs text-slate-500 font-medium tabular-nums">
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
            className={`relative cursor-pointer select-none ${
              revealed ? "" : "hover:scale-[1.02]"
            } transition-transform`}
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
                className={`bg-gradient-to-br from-navy-900 to-navy-900/90 border border-navy-800/50 rounded-3xl p-16 text-center ${
                  revealed ? "invisible" : ""
                }`}
                style={{ backfaceVisibility: "hidden" }}
              >
                <p className="text-xs text-slate-600 font-medium uppercase tracking-widest mb-6">
                  Tap to reveal
                </p>
                <p className="text-5xl font-extrabold tracking-tight">{card.front}</p>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-navy-900 to-navy-800/90 border border-navy-700/50 rounded-3xl p-16 text-center"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <p className="text-xs text-slate-600 font-medium uppercase tracking-widest mb-6">
                  Answer
                </p>
                <p className="text-4xl font-extrabold text-green-400 tracking-tight">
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
          {ratings.map(({ label, quality, color }) => (
            <button
              key={label}
              onClick={() => handleRate(quality)}
              className={`${color} text-white font-semibold py-3 rounded-xl transition-all text-xs border active:scale-95`}
            >
              {label}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
