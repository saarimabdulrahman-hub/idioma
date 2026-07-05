"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Icon } from "@/components/ui/Icons";
import { AIAssistant } from "@/components/ai/AIAssistant";

interface Vocab { id: string; word: string; translation: string }
interface Exercise { id: string; prompt: string; answerKey: string }
interface Lesson {
  id: string; title: string; contentType: string;
  content: string | null; videoUrl: string | null;
  vocab: Vocab[]; exercises: Exercise[];
}
interface Section { id: string; title: string; lessons: Lesson[] }
interface Course { id: string; title: string; language: string; level: string; sections: Section[] }

export function LessonViewer({ course, firstLessonId }: { course: Course; firstLessonId: string | undefined }) {
  const params = useParams();
  const locale = (params?.locale as string) || "en";
  const [activeLessonId, setActiveLessonId] = useState<string | null>(firstLessonId || null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const activeLesson = course.sections.flatMap((s) => s.lessons).find((l) => l.id === activeLessonId);

  // Load progress
  useEffect(() => {
    fetch(`/api/progress?courseId=${course.id}`)
      .then((r) => r.json())
      .then((data) => {
        const completed = new Set<string>(data.progress?.filter((p: any) => p.completed).map((p: any) => p.lessonId) || []);
        setCompletedLessons(completed);
      })
      .catch(() => {});
  }, [course.id]);

  const allLessons = course.sections.flatMap((s) => s.lessons);
  const totalLessons = allLessons.length;
  const completedCount = allLessons.filter((l) => completedLessons.has(l.id)).length;
  const allDone = totalLessons > 0 && completedCount === totalLessons;
  const isCompleted = activeLessonId ? completedLessons.has(activeLessonId) : false;

  const toggleComplete = async () => {
    if (!activeLessonId) return;
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: activeLessonId, courseId: course.id }),
    });
    const data = await res.json();
    if (data.progress) {
      setCompletedLessons((prev) => {
        const next = new Set(prev);
        data.progress.completed ? next.add(activeLessonId) : next.delete(activeLessonId);
        return next;
      });
    }
  };

  return (
    <div className="flex gap-6">
      {/* Sidebar */}
      <aside className="w-72 shrink-0">
        <Link href={`/${locale}/dashboard/my-courses`} className="text-sm text-slate-500 hover:text-slate-300 mb-4 inline-flex items-center gap-1 transition-colors">
          <Icon name="chevron-right" className="w-3 h-3 rotate-180" /> Back to My Courses
        </Link>
        <h2 className="font-bold text-lg mb-4">{course.title}</h2>
        <div className="space-y-0.5">
          {course.sections.map((section, si) => (
            <div key={section.id}>
              <p className="text-[11px] text-slate-600 font-semibold uppercase tracking-widest px-3 py-2 mt-2">
                {section.title}
              </p>
              {section.lessons.map((lesson, li) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all ${
                    activeLessonId === lesson.id
                      ? "bg-red-600/10 text-red-400 font-medium border border-red-600/20"
                      : "text-slate-400 hover:text-slate-200 hover:bg-navy-800/50 border border-transparent"
                  }`}
                >
                  <span className="text-slate-600 mr-2">{li + 1}.</span>
                  {lesson.title}
                </button>
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1">
        {activeLesson ? (
          <div className="bg-navy-900/60 border border-navy-800/50 rounded-2xl p-8 lg:p-10">
            <h1 className="text-2xl font-extrabold mb-8">{activeLesson.title}</h1>

            {activeLesson.videoUrl && (
              <div className="mb-8 aspect-video rounded-xl overflow-hidden bg-black ring-1 ring-navy-800">
                <iframe src={activeLesson.videoUrl} className="w-full h-full" allowFullScreen />
              </div>
            )}

            {activeLesson.content && (
              <div className="prose prose-invert max-w-none mb-10">
                {activeLesson.content.split("\n").map((line, i) => {
                  if (line.startsWith("- ")) {
                    return <li key={i} className="text-slate-300 ml-4">{line.slice(2)}</li>;
                  }
                  if (line.trim() === "") return <br key={i} />;
                  return <p key={i} className="text-slate-300 leading-relaxed whitespace-pre-wrap">{line}</p>;
                })}
              </div>
            )}

            {/* Mark Complete */}
            <div className="mb-8 pt-6 border-t border-navy-800">
              <button
                onClick={toggleComplete}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  isCompleted
                    ? "bg-emerald-600/20 text-emerald-400 border border-emerald-600/30"
                    : "bg-teal-600 hover:bg-teal-500 text-white"
                }`}
              >
                <Icon name="check" className="w-4 h-4" />
                {isCompleted ? "✓ Completed" : "Mark as Complete"}
              </button>
            </div>

            {/* Certificate */}
            {allDone && (
              <div className="mb-8 p-5 bg-emerald-50 border border-emerald-200 rounded-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                      <span className="text-xl">🎓</span>
                    </div>
                    <div>
                      <p className="font-bold text-emerald-800">Course Complete!</p>
                      <p className="text-xs text-emerald-600">You&apos;ve completed all {totalLessons} lessons</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const cert = `Idioma Certificate of Completion\n\nThis certifies that\n\nDEMO USER\n\nhas successfully completed\n\n${course.title}\n\nDate: ${new Date().toLocaleDateString()}\n\nidioma.dev`;
                      const blob = new Blob([cert], { type: "text/plain" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url; a.download = `Idioma-Certificate-${course.id}.txt`;
                      a.click(); URL.revokeObjectURL(url);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-emerald-500/20"
                  >
                    Download Certificate
                  </button>
                </div>
              </div>
            )}

            {/* Vocab */}
            {activeLesson.vocab.length > 0 && (
              <div className="mb-8">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Icon name="book" className="w-4 h-4 text-slate-400" />
                  Vocabulary
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeLesson.vocab.map((v) => (
                    <div key={v.id} className="bg-navy-800/50 border border-navy-700/50 rounded-xl px-4 py-3 flex justify-between items-center text-sm">
                      <span className="font-semibold">{v.word}</span>
                      <span className="text-slate-500">{v.translation}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Exercises */}
            {activeLesson.exercises.length > 0 && (
              <div>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Icon name="star" className="w-4 h-4 text-slate-400" />
                  Exercises
                </h3>
                {activeLesson.exercises.map((ex, i) => (
                  <details key={ex.id} className="group bg-navy-800/50 border border-navy-700/50 rounded-xl mb-2 overflow-hidden">
                    <summary className="px-5 py-3.5 cursor-pointer text-sm font-medium">
                      {i + 1}. {ex.prompt}
                    </summary>
                    <div className="px-5 pb-3.5 text-sm text-green-400 border-t border-navy-700/50 pt-3 mt-1">
                      <span className="text-slate-500 text-xs uppercase tracking-wider">Answer: </span>
                      {ex.answerKey}
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-navy-900/60 border border-navy-800/50 rounded-2xl p-16 text-center">
            <div className="w-16 h-16 bg-navy-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="book" className="w-7 h-7 text-slate-500" />
            </div>
            <p className="text-slate-400">Select a lesson from the sidebar to begin.</p>
          </div>
        )}
      </div>

      <AIAssistant
        language={course.language}
        level={course.level}
        lessonTitle={activeLesson?.title || "General"}
        vocab={activeLesson?.vocab.map((v: any) => v.word) || []}
      />
    </div>
  );
}
