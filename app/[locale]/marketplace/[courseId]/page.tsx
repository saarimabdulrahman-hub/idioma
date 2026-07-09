import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icons";
import { BuyButton } from "./BuyButton";
import { EnrollButton } from "./EnrollButton";
import { ReviewsSection } from "@/components/course/ReviewsSection";

interface PageProps { params: Promise<{ courseId: string; locale: string }>; }

const FLAGS: Record<string, string> = { German: "🇩🇪", French: "🇫🇷", Spanish: "🇪🇸", Japanese: "🇯🇵", Italian: "🇮🇹" };

export default async function CourseDetailPage({ params }: PageProps) {
  const { courseId, locale } = await params;
  const session = await auth();
  const userId = (session?.user as any)?.id;

  const course = await prisma.course.findUnique({
    where: { id: courseId, status: "PUBLISHED" },
    include: {
      instructor: { select: { id: true, name: true, image: true } },
      sections: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, videoUrl: true } } },
      },
      _count: { select: { enrollments: true, reviews: true } },
    },
  });

  if (!course) notFound();

  const alreadyEnrolled = userId
    ? await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } })
    : null;

  const totalLessons = course.sections.reduce((sum, s) => sum + s.lessons.length, 0);
  const totalSections = course.sections.length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 mb-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl translate-x-10 -translate-y-10" />
        <div className="absolute bottom-0 left-20 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="relative flex items-start gap-6">
          <div className="text-6xl shrink-0">{FLAGS[course.language] || "📚"}</div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-bold bg-teal-600 px-3 py-1 rounded-full">{course.level}</span>
              <span className="text-xs text-slate-400">{course.language}</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-3">{course.title}</h1>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">{course.description}</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-slate-400">
              <span>By {course.instructor.name}</span>
              <span>·</span>
              <span>{course._count.enrollments} students enrolled</span>
              <span>·</span>
              <span className="text-amber-400">★ 4.8 ({course._count.reviews} reviews)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* What you'll learn */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-900 mb-4">What you&apos;ll learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                `Master essential ${course.language} vocabulary and phrases`,
                `Build confidence in everyday conversations`,
                `Understand core grammar concepts at ${course.level} level`,
                "Practice with real-world scenarios and exercises",
                "Track progress with SRS flashcards and quizzes",
                "Earn a certificate of completion",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-zinc-700">
                  <Icon name="check" className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Course content / Curriculum */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-900 mb-1">Course Content</h2>
            <p className="text-sm text-zinc-500 mb-4">{totalSections} sections · {totalLessons} lessons</p>
            <div className="space-y-2">
              {course.sections.map((section, i) => (
                <details key={section.id} className="group border border-zinc-200 rounded-2xl overflow-hidden">
                  <summary className="px-5 py-4 cursor-pointer hover:bg-zinc-50 font-medium text-zinc-900 flex items-center justify-between">
                    <span>Section {i + 1}: {section.title}</span>
                    <span className="text-xs text-zinc-400 ml-3 flex items-center gap-1">
                      {section.lessons.length} lessons
                      <Icon name="chevron-right" className="w-3.5 h-3.5 group-open:rotate-90 transition-transform" />
                    </span>
                  </summary>
                  <div className="px-5 pb-3 space-y-0.5">
                    {section.lessons.map((lesson, j) => (
                      <div key={lesson.id} className="flex items-center gap-3 text-sm text-zinc-600 py-2 px-3 rounded-lg hover:bg-zinc-50">
                        {lesson.videoUrl ? (
                          <span className="text-teal-500 text-xs">▶</span>
                        ) : (
                          <span className="text-zinc-400 text-xs">📄</span>
                        )}
                        <span className="text-zinc-400 text-xs w-5">{j + 1}</span>
                        {lesson.title}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Instructor */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-900 mb-4">Instructor</h2>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-xl font-bold shrink-0">
                {(course.instructor.name || "I")[0].toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-zinc-900">{course.instructor.name}</h3>
                <p className="text-sm text-zinc-500 mt-1">
                  Experienced {course.language} teacher. Passionate about helping students achieve fluency through structured, engaging lessons.
                </p>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <ReviewsSection courseId={courseId} />
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm sticky top-6">
            <div className="text-4xl font-extrabold text-zinc-900 tracking-tight mb-1">
              ${(course.price / 100).toFixed(2)}
            </div>
            <p className="text-xs text-zinc-500 mb-6">One-time payment · Lifetime access · 30-day money-back guarantee</p>

            {alreadyEnrolled ? (
              <a href={`/${locale}/dashboard/my-courses/${course.id}`}
                className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-lg shadow-emerald-500/20">
                Go to Course <Icon name="arrow-right" className="w-4 h-4" />
              </a>
            ) : (
              <div className="space-y-3">
                <BuyButton courseId={course.id} userId={userId} />
                <EnrollButton courseId={course.id} userId={userId} locale={locale} price={course.price} />
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-zinc-200 space-y-3 text-sm">
              {[
                { icon: "book" as const, text: `${totalLessons} lessons in ${totalSections} sections` },
                { icon: "globe" as const, text: `${course.language} · Level ${course.level}` },
                { icon: "clock" as const, text: "Self-paced learning" },
                { icon: "check" as const, text: "Full lifetime access" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-zinc-600">
                  <Icon name={icon} className="w-4 h-4 text-teal-500" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
