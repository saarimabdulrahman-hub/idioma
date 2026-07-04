"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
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

  if (cards.length === 0) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
        <p className="text-zinc-400 text-lg">No cards due today! 🎉</p>
        <p className="text-zinc-500 text-sm mt-2">
          Come back tomorrow or add more words from your courses.
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
        <p className="text-white text-xl font-bold mb-2">Session complete!</p>
        <p className="text-zinc-400">You reviewed {cards.length} cards.</p>
        <Button className="mt-4" onClick={() => { setIndex(0); setRevealed(false); setDone(false); }}>
          Review Again
        </Button>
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
      setIndex(index + 1);
      setRevealed(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-red-600 rounded-full transition-all"
            style={{ width: `${((index + 1) / cards.length) * 100}%` }}
          />
        </div>
        <span className="text-sm text-zinc-400">
          {index + 1}/{cards.length}
        </span>
      </div>

      {/* Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center mb-6">
        <div className="text-4xl font-bold mb-2">{card.front}</div>

        {revealed ? (
          <div className="mt-6 pt-6 border-t border-zinc-800">
            <p className="text-zinc-400 text-sm mb-1">Answer</p>
            <p className="text-2xl text-green-400 font-semibold">{card.back}</p>
          </div>
        ) : (
          <Button
            className="mt-6"
            variant="secondary"
            size="lg"
            onClick={() => setRevealed(true)}
          >
            Show Answer
          </Button>
        )}
      </div>

      {/* Rating */}
      {revealed && (
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: "Again", quality: 0, color: "bg-red-700 hover:bg-red-600" },
            { label: "Hard", quality: 2, color: "bg-orange-700 hover:bg-orange-600" },
            { label: "Good", quality: 3, color: "bg-green-700 hover:bg-green-600" },
            { label: "Easy", quality: 5, color: "bg-emerald-700 hover:bg-emerald-600" },
          ].map(({ label, quality, color }) => (
            <button
              key={label}
              onClick={() => handleRate(quality)}
              className={`${color} text-white font-medium py-3 rounded-lg transition-colors text-sm`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
