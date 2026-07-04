"use client";

import { useState } from "react";
import Link from "next/link";

interface Lesson {
  id: string;
  title: string;
  contentType: string;
  content: string | null;
  videoUrl: string | null;
  vocab: { id: string; word: string; translation: string }[];
  exercises: { id: string; prompt: string; answerKey: string }[];
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface Course {
  id: string;
  title: string;
  sections: Section[];
}

export function LessonViewer({
  course,
  firstLessonId,
}: {
  course: Course;
  firstLessonId: string | undefined;
}) {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(
    firstLessonId || null
  );

  const activeLesson = course.sections
    .flatMap((s) => s.lessons)
    .find((l) => l.id === activeLessonId);

  return (
    <div className="flex gap-6">
      {/* Sidebar: lesson list */}
      <aside className="w-72 shrink-0">
        <Link
          href="/dashboard/my-courses"
          className="text-sm text-zinc-400 hover:text-white mb-3 inline-block"
        >
          ← Back to My Courses
        </Link>
        <h2 className="font-bold text-lg mb-3">{course.title}</h2>
        <div className="space-y-1">
          {course.sections.map((section, si) => (
            <div key={section.id}>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide px-2 py-1 mt-2">
                {section.title}
              </p>
              {section.lessons.map((lesson, li) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    activeLessonId === lesson.id
                      ? "bg-red-600/20 text-red-400 font-medium"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  {li + 1}. {lesson.title}
                </button>
              ))}
            </div>
          ))}
        </div>
      </aside>

      {/* Main: lesson content */}
      <div className="flex-1">
        {activeLesson ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8">
            <h1 className="text-2xl font-bold mb-6">{activeLesson.title}</h1>

            {activeLesson.videoUrl && (
              <div className="mb-6 aspect-video rounded-lg overflow-hidden bg-black">
                <iframe
                  src={activeLesson.videoUrl}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            )}

            {activeLesson.content && (
              <div className="prose prose-invert max-w-none mb-8 whitespace-pre-wrap">
                {activeLesson.content}
              </div>
            )}

            {/* Vocabulary */}
            {activeLesson.vocab.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold mb-3">Vocabulary</h3>
                <div className="grid grid-cols-2 gap-2">
                  {activeLesson.vocab.map((v) => (
                    <div
                      key={v.id}
                      className="bg-zinc-800 rounded px-3 py-2 flex justify-between text-sm"
                    >
                      <span className="font-medium">{v.word}</span>
                      <span className="text-zinc-400">{v.translation}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Exercises */}
            {activeLesson.exercises.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Exercises</h3>
                {activeLesson.exercises.map((ex, i) => (
                  <details key={ex.id} className="bg-zinc-800 rounded-lg mb-2">
                    <summary className="px-4 py-3 cursor-pointer text-sm">
                      {i + 1}. {ex.prompt}
                    </summary>
                    <div className="px-4 pb-3 text-sm text-green-400">
                      Answer: {ex.answerKey}
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
            <p className="text-zinc-400">Select a lesson to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
