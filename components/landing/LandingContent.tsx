"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/Icons";

interface CourseCard {
  id: string; title: string; language: string; level: string;
  description: string; price: number;
  instructor: { name: string | null };
  _count: { enrollments: number; reviews: number };
}

const FLAGS: Record<string, string> = {
  German: "🇩🇪", French: "🇫🇷", Spanish: "🇪🇸",
  Japanese: "🇯🇵", Italian: "🇮🇹", Portuguese: "🇵🇹",
  Russian: "🇷🇺", Chinese: "🇨🇳", Korean: "🇰🇷", Arabic: "🇸🇦",
};

const LANGUAGES = ["German", "French", "Spanish", "Japanese", "Italian", "Portuguese", "Russian", "Chinese", "Korean", "Arabic"];
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export function LandingContent() {
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState<CourseCard[]>([]);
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) router.push(`/${locale}/marketplace?search=${encodeURIComponent(search)}`);
    else router.push(`/${locale}/marketplace`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero — dark section */}
      <section className="relative bg-slate-900 pt-16 pb-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-sora), sans-serif" }}>
              {t("hero.line1")}
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto">
              {t("hero.subtitle")}
            </p>

            {/* Search bar — primary CTA */}
            <form onSubmit={handleSearch} className="max-w-xl mx-auto">
              <div className="relative">
                <Icon name="search" className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 bg-white border border-zinc-200 rounded-2xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all text-base shadow-lg"
                />
              </div>
            </form>

            {/* Trust bar */}
            <div className="flex items-center justify-center gap-8 mt-8 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">★ Trusted by 50,000+ learners</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">30-day money-back guarantee</span>
            </div>
          </motion.div>

          {/* Category chips */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {LANGUAGES.map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l === language ? "" : l)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  language === l
                    ? "bg-teal-600 text-white shadow-sm"
                    : "bg-white/10 backdrop-blur-sm text-slate-300 hover:bg-white/20"
                }`}
              >
                {FLAGS[l]} {l}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course grid section — subtle gray bg so white cards pop */}
      <section className="bg-slate-50 pb-20">
        <div className="max-w-6xl mx-auto px-4 pt-12">
          {/* Filters row */}
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-extrabold text-zinc-900">
              {language ? `${language} Courses` : "Featured Courses"}
            </h2>
            <div className="flex-1" />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="h-10 px-4 bg-white border border-zinc-200 rounded-xl text-sm text-zinc-600 focus:outline-none focus:border-teal-400 cursor-pointer shadow-sm"
            >
              <option value="">All Levels</option>
              {LEVELS.map((l) => (<option key={l} value={l}>{l}</option>))}
            </select>
          </div>

          {/* Course cards */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl border border-zinc-100 overflow-hidden animate-pulse shadow-sm">
                  <div className="h-40 bg-zinc-100" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-zinc-100 rounded w-3/4" />
                    <div className="h-3 bg-zinc-100 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="search" className="w-7 h-7 text-zinc-400" />
              </div>
              <p className="text-zinc-500">No courses found. Try a different filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {courses.map((course) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <a
                    href={`/${locale}/marketplace/${course.id}`}
                    className="group block bg-white rounded-2xl border border-zinc-200/80 overflow-hidden hover:shadow-xl hover:shadow-zinc-200/70 hover:-translate-y-1 transition-all duration-200 shadow-sm"
                  >
                    {/* Thumbnail — colored gradient per language */}
                    <div className={`h-40 flex items-center justify-center relative ${
                      course.language === "German" ? "bg-gradient-to-br from-amber-600 to-orange-700" :
                      course.language === "French" ? "bg-gradient-to-br from-indigo-600 to-blue-700" :
                      course.language === "Spanish" ? "bg-gradient-to-br from-red-500 to-rose-600" :
                      course.language === "Japanese" ? "bg-gradient-to-br from-rose-500 to-pink-600" :
                      "bg-gradient-to-br from-slate-600 to-slate-700"
                    }`}>
                      <span className="text-5xl opacity-30">{FLAGS[course.language] || "📚"}</span>
                      <span className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-xs font-bold px-2.5 py-1 rounded-lg text-white">
                        {course.level}
                      </span>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-sm text-zinc-900 group-hover:text-teal-600 transition-colors line-clamp-2 leading-snug">
                        {course.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-1">
                        {course.instructor.name || "Instructor"}
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-amber-500">
                        <Icon name="star" className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-bold text-zinc-700">4.8</span>
                        <span className="text-xs text-zinc-400">
                          ({course._count.enrollments})
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-100">
                        <span className="font-extrabold text-base text-zinc-900">
                          ${(course.price / 100).toFixed(0)}
                        </span>
                        {course._count.enrollments > 50 && (
                          <span className="text-[10px] bg-amber-100 text-amber-700 font-semibold px-2 py-0.5 rounded-full">
                            Bestseller
                          </span>
                        )}
                      </div>
                    </div>
                  </a>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-slate-900 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-4"
          style={{ fontFamily: "var(--font-sora), sans-serif" }}>
          Ready to start learning?
        </h2>
        <p className="text-slate-400 mb-8">Join 50,000+ learners on Idioma today.</p>
        <a
          href={`/${locale}/signup`}
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-8 py-3.5 rounded-2xl transition-all text-base shadow-lg shadow-teal-500/20"
        >
          Get Started for Free
          <Icon name="arrow-right" className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}
