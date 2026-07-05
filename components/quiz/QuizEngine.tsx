"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/components/ui/Icons";

interface Question {
  id: string; question: string; options: string[]; answer: string;
}

export function QuizEngine({ courseId }: { courseId: string }) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);
  const [courseTitle, setCourseTitle] = useState("");

  useEffect(() => {
    fetch(`/api/quiz?courseId=${courseId}`)
      .then((r) => r.json())
      .then((data) => {
        setQuestions(data.questions || []);
        setCourseTitle(data.courseTitle || "");
        setLoading(false);
      });
  }, [courseId]);

  const handleAnswer = (option: string) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    if (option === questions[current].answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setDone(true);
      fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, score: score + (selected === questions[current].answer ? 1 : 0), total: questions.length }),
      });
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-zinc-500">Loading quiz...</div>;
  }

  if (questions.length === 0) {
    return <div className="text-center py-12 text-zinc-500">No quiz available for this course yet.</div>;
  }

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 ${pct >= 80 ? "bg-emerald-50" : pct >= 50 ? "bg-amber-50" : "bg-red-50"}`}>
          <span className="text-4xl">{pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"}</span>
        </div>
        <h2 className="text-2xl font-extrabold text-zinc-900 mb-2">Quiz Complete!</h2>
        <p className="text-zinc-500 mb-1">{courseTitle}</p>
        <p className="text-4xl font-extrabold text-teal-600 mb-2">{score}/{questions.length}</p>
        <p className="text-sm text-zinc-400 mb-8">{pct}% correct</p>
        <button
          onClick={() => { setCurrent(0); setScore(0); setSelected(null); setAnswered(false); setDone(false); }}
          className="bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex-1 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
          <div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
        </div>
        <span className="text-xs text-zinc-500 font-medium">{current + 1}/{questions.length}</span>
      </div>

      {/* Score */}
      <div className="text-right mb-4">
        <span className="text-sm font-semibold text-teal-600">Score: {score}</span>
      </div>

      {/* Question */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm mb-6">
        <h3 className="text-lg font-bold text-zinc-900 mb-6">{q.question}</h3>
        <div className="space-y-3">
          {q.options.map((option) => {
            let style = "border-zinc-200 hover:border-teal-300 hover:bg-teal-50";
            if (answered) {
              if (option === q.answer) style = "border-emerald-400 bg-emerald-50 text-emerald-700";
              else if (option === selected) style = "border-red-400 bg-red-50 text-red-700";
              else style = "border-zinc-200 opacity-50";
            }
            return (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                disabled={answered}
                className={`w-full text-left px-5 py-3.5 rounded-xl border text-sm font-medium transition-all ${style}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`mt-4 text-sm font-semibold ${selected === q.answer ? "text-emerald-600" : "text-red-600"}`}>
            {selected === q.answer ? "✓ Correct!" : `✗ Incorrect — the answer is "${q.answer}"`}
          </div>
        )}
      </div>

      {answered && (
        <button onClick={handleNext}
          className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 text-white font-semibold rounded-xl transition-all text-sm">
          {current + 1 >= questions.length ? "See Results" : "Next →"}
        </button>
      )}
    </div>
  );
}
