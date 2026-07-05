"use client";

import { useState, useEffect } from "react";

export function RecommendationsList({ locale }: { locale: string }) {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/ai/recommend")
      .then((r) => r.json())
      .then((d) => { setCourses(d.courses || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-sm text-zinc-500">Loading recommendations...</div>;
  if (courses.length === 0) return <p className="text-sm text-zinc-500">Enroll in courses to get personalized recommendations.</p>;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {courses.map((c: any) => (
        <a key={c.id} href={`/${locale}/marketplace/${c.id}`}
          className="group block bg-zinc-50 hover:bg-zinc-100 rounded-xl p-3 transition-colors border border-zinc-100 hover:border-teal-200">
          <div className="text-lg mb-2">
            {c.language === "German" ? "🇩🇪" : c.language === "French" ? "🇫🇷" : c.language === "Spanish" ? "🇪🇸" : c.language === "Japanese" ? "🇯🇵" : c.language === "Italian" ? "🇮🇹" : "📚"}
          </div>
          <p className="text-sm font-semibold text-zinc-900 group-hover:text-teal-600 transition-colors line-clamp-2">{c.title}</p>
          <p className="text-xs text-zinc-500 mt-1">{c.instructor?.name || "Instructor"} · Level {c.level}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="font-bold text-sm text-zinc-900">${(c.price / 100).toFixed(0)}</span>
            <span className="text-[10px] bg-teal-50 text-teal-600 px-2 py-0.5 rounded-full font-medium">{c._count?.enrollments || 0} students</span>
          </div>
        </a>
      ))}
    </div>
  );
}
