"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { QuizEngine } from "@/components/quiz/QuizEngine";

export default function QuizPage() {
  const searchParams = useSearchParams();
  const [courseId, setCourseId] = useState(searchParams.get("courseId") || "");

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold text-zinc-900 mb-2">Quiz</h1>
      <p className="text-zinc-500 mb-8">Test your vocabulary knowledge</p>

      {!courseId ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-zinc-500 mb-4">Enter a course ID to start a quiz</p>
          <input
            type="text"
            placeholder="Course ID"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-full max-w-xs h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:border-teal-400 text-sm mb-4"
          />
          <br />
          <button
            onClick={() => window.location.search = `?courseId=${courseId}`}
            disabled={!courseId}
            className="bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm"
          >
            Start Quiz
          </button>
        </div>
      ) : (
        <QuizEngine courseId={courseId} />
      )}
    </div>
  );
}
