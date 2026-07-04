"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";

interface CourseCard {
  id: string;
  title: string;
  language: string;
  level: string;
  description: string;
  price: number;
  thumbnail: string | null;
  instructor: { id: string; name: string | null; image: string | null };
  _count: { enrollments: number; reviews: number };
}

export default function MarketplacePage() {
  const [courses, setCourses] = useState<CourseCard[]>([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (language) params.set("language", language);
    if (level) params.set("level", level);
    if (search) params.set("search", search);
    params.set("sort", "newest");

    setLoading(true);
    fetch(`/api/courses?${params}`)
      .then((r) => r.json())
      .then((data) => setCourses(data.courses || []))
      .finally(() => setLoading(false));
  }, [language, level, search]);

  const LANGUAGES = ["German", "French", "Spanish", "Japanese", "Italian"];
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Browse Courses</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <Input
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-zinc-800 border border-zinc-600 rounded px-3 py-2 text-sm text-white"
        >
          <option value="">All Languages</option>
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="bg-zinc-800 border border-zinc-600 rounded px-3 py-2 text-sm text-white"
        >
          <option value="">All Levels</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* Language quick chips */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {LANGUAGES.map((l) => (
          <button
            key={l}
            onClick={() => setLanguage(l === language ? "" : l)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              language === l
                ? "bg-red-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="text-zinc-400">Loading courses...</div>
      ) : courses.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
          <p className="text-zinc-400 text-lg">No courses found.</p>
          <p className="text-zinc-500 text-sm mt-2">
            Try adjusting your filters, or check back soon for new courses.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/marketplace/${course.id}`}
              className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-600 transition-colors group"
            >
              {/* Thumbnail placeholder */}
              <div className="h-40 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <span className="text-4xl opacity-30">
                  {course.language === "German" ? "🇩🇪"
                   : course.language === "French" ? "🇫🇷"
                   : course.language === "Spanish" ? "🇪🇸"
                   : course.language === "Japanese" ? "🇯🇵"
                   : course.language === "Italian" ? "🇮🇹"
                   : "📚"}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold group-hover:text-red-400 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-1">
                  {course.instructor.name || "Instructor"}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-sm bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">
                    {course.level}
                  </span>
                  <span className="font-bold text-lg">
                    ${(course.price / 100).toFixed(0)}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 mt-2">
                  {course._count.enrollments} students
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
