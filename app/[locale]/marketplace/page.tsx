"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icons";
import { CourseThumbnail } from "@/components/ui/CourseThumbnail";

interface CourseCard {
  id: string;
  title: string;
  language: string;
  level: string;
  description: string;
  price: number;
  instructor: { id: string; name: string | null };
  _count: { enrollments: number; reviews: number };
}

const FLAGS: Record<string, string> = {
  German: "🇩🇪", French: "🇫🇷", Spanish: "🇪🇸",
  Japanese: "🇯🇵", Italian: "🇮🇹", Portuguese: "🇵🇹",
  Russian: "🇷🇺", Chinese: "🇨🇳", Korean: "🇰🇷", Arabic: "🇸🇦",
};

const LANGUAGES = ["German", "French", "Spanish", "Japanese", "Italian"];
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export default function MarketplacePage() {
  const params = useParams();
  const locale = (params?.locale as string) || "en";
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

    setLoading(true);
    fetch(`/api/courses?${params}`)
      .then((r) => r.json())
      .then((data) => setCourses(data.courses || []))
      .finally(() => setLoading(false));
  }, [language, level, search]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-1">Browse Courses</h1>
        <p className="text-slate-400 text-sm">
          Find the perfect course for your language goals
        </p>
      </div>

      {/* Search & filters */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Icon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-10 pr-4 bg-navy-900/80 border border-navy-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-slate-600 transition-all text-sm"
          />
        </div>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="h-11 px-4 bg-navy-900/80 border border-navy-800 rounded-xl text-sm text-white focus:outline-none cursor-pointer"
        >
          <option value="">All Languages</option>
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>{FLAGS[l]} {l}</option>
          ))}
        </select>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="h-11 px-4 bg-navy-900/80 border border-navy-800 rounded-xl text-sm text-white focus:outline-none cursor-pointer"
        >
          <option value="">All Levels</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* Language chips */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {LANGUAGES.map((l) => (
          <button
            key={l}
            onClick={() => setLanguage(l === language ? "" : l)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              language === l
                ? "bg-teal-600 text-white shadow-lg shadow-teal-500/20"
                : "bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 hover:shadow-sm"
            }`}
          >
            {FLAGS[l]} {l}
          </button>
        ))}
      </div>

      {/* Course grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-navy-900/60 border border-navy-800/50 rounded-2xl overflow-hidden animate-pulse">
              <div className="h-44 bg-navy-800" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-navy-800 rounded w-3/4" />
                <div className="h-3 bg-navy-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="bg-navy-900/60 border border-navy-800/50 rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-navy-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Icon name="search" className="w-7 h-7 text-slate-500" />
          </div>
          <p className="text-slate-400 text-lg">No courses found.</p>
          <p className="text-slate-500 text-sm mt-1">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {courses.map((course) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Link
                href={`/${locale}/marketplace/${course.id}`}
                className="group block bg-navy-900/60 border border-navy-800/50 rounded-2xl overflow-hidden hover:border-navy-700 hover:bg-navy-900/80 transition-all"
              >
                {/* Thumbnail */}
                <div className="h-44">
                  <CourseThumbnail language={course.language} />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {course.instructor.name || "Instructor"}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-navy-800/50">
                    <div className="flex items-center gap-1 text-amber-400 text-sm">
                      <Icon name="star" className="w-3.5 h-3.5" />
                      <span className="text-slate-400 text-xs">
                        {course._count.enrollments} students
                      </span>
                    </div>
                    <span className="font-extrabold text-lg tracking-tight">
                      ${(course.price / 100).toFixed(0)}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
