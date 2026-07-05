import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Icon } from "@/components/ui/Icons";
import Link from "next/link";

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await auth();
  const userId = (session?.user as any)?.id;

  const [enrollments, dueCards, totalCompleted, quizAttempts] = await Promise.all([
    prisma.enrollment.count({ where: { userId } }).catch(() => 0),
    prisma.sRSCard.count({ where: { userId, dueDate: { lte: new Date() } } }).catch(() => 0),
    prisma.lessonProgress.count({ where: { userId, completed: true } }).catch(() => 0),
    prisma.quizAttempt.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5 }).catch(() => []),
  ]);

  const enrollmentsData = await prisma.enrollment.findMany({
    where: { userId },
    include: {
      course: {
        include: {
          sections: { include: { lessons: { select: { id: true } } } },
        },
      },
    },
    orderBy: { purchasedAt: "desc" },
  }).catch(() => []);

  // Calculate progress for each enrollment
  const coursesWithProgress = await Promise.all(
    enrollmentsData.map(async (e) => {
      const totalLessons = e.course.sections.reduce((s, sec) => s + sec.lessons.length, 0);
      const completed = await prisma.lessonProgress.count({
        where: { userId, courseId: e.courseId, completed: true },
      }).catch(() => 0);
      return { ...e, totalLessons, completedLessons: completed, percent: totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0 };
    })
  );

  const totalMinutes = quizAttempts.length * 5; // rough estimate

  return (
    <div className="max-w-5xl">
      {/* Welcome */}
      <div className="mb-8">
        <p className="text-sm text-zinc-500 font-medium mb-1">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
          My Learning
        </h1>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Courses", value: enrollments, icon: "book" as const, color: "from-violet-500/10 to-violet-600/5 border-violet-500/20 text-violet-600" },
          { label: "Lessons done", value: totalCompleted, icon: "check" as const, color: "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 text-emerald-600" },
          { label: "Minutes learned", value: totalMinutes, icon: "clock" as const, color: "from-blue-500/10 to-blue-600/5 border-blue-500/20 text-blue-600" },
          { label: "Cards due", value: dueCards, icon: "flashcard" as const, color: dueCards > 0 ? "from-amber-500/10 to-amber-600/5 border-amber-500/20 text-amber-600" : "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 text-emerald-600" },
        ].map((stat) => (
          <div key={stat.label} className={`bg-gradient-to-br ${stat.color} border bg-white rounded-2xl p-4 shadow-sm`}>
            <div className="flex items-center gap-2 mb-2">
              <Icon name={stat.icon} className="w-3.5 h-3.5 opacity-60" />
              <p className="text-xs font-semibold opacity-70">{stat.label}</p>
            </div>
            <p className="text-2xl font-extrabold tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main content — two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — course progress (2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-zinc-900">In Progress</h2>
            <Link href={`/${locale}/marketplace`} className="text-sm font-medium text-teal-600 hover:text-teal-500 transition-colors">
              Browse more →
            </Link>
          </div>

          {coursesWithProgress.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center shadow-sm">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="search" className="w-7 h-7 text-teal-500" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2">Start learning something new</h3>
              <p className="text-zinc-500 text-sm mb-6 max-w-sm mx-auto">
                Browse our marketplace to find courses in the language you want to master.
              </p>
              <Link href={`/${locale}/marketplace`}
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20">
                Browse Courses <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {coursesWithProgress.map((e: any) => (
                <Link key={e.id} href={`/${locale}/dashboard/my-courses/${e.courseId}`}
                  className="block bg-white border border-zinc-200 rounded-2xl p-5 hover:shadow-md hover:border-zinc-300 transition-all group shadow-sm">
                  <div className="flex items-start gap-4">
                    {/* Course icon */}
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-xl shrink-0">
                      {e.course.language === "German" ? "🇩🇪" : e.course.language === "French" ? "🇫🇷" : e.course.language === "Spanish" ? "🇪🇸" : e.course.language === "Japanese" ? "🇯🇵" : "📚"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-zinc-900 group-hover:text-teal-600 transition-colors">{e.course.title}</h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{e.course.language} · Level {e.course.level}</p>
                      {/* Progress bar */}
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                          <div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${e.percent}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-zinc-500 tabular-nums">{e.percent}%</span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">{e.completedLessons}/{e.totalLessons} lessons completed</p>
                    </div>
                    <Icon name="chevron-right" className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 shrink-0 mt-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right — activity + review (1/3 width) */}
        <div className="space-y-4">
          {/* Daily review card */}
          {dueCards > 0 ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="flashcard" className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-3xl font-extrabold text-amber-700">{dueCards}</p>
              <p className="text-sm text-amber-600 font-medium mt-1">flashcards due today</p>
              <Link href={`/${locale}/dashboard/flashcards`}
                className="inline-flex items-center gap-2 mt-4 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm">
                Review Now →
              </Link>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="check" className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="text-lg font-bold text-emerald-700">All caught up!</p>
              <p className="text-sm text-emerald-600 mt-1">No flashcards due today</p>
            </div>
          )}

          {/* Recent quiz attempts */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-3">Recent Quizzes</h3>
            {quizAttempts.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-sm text-zinc-500">No quiz attempts yet</p>
                <Link href={`/${locale}/dashboard/quiz`} className="text-sm font-medium text-teal-600 hover:text-teal-500 mt-1 inline-block">
                  Take a quiz →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {quizAttempts.map((q: any) => (
                  <div key={q.id} className="flex items-center justify-between py-2 border-b border-zinc-100 last:border-0">
                    <div>
                      <p className="text-xs text-zinc-500">{new Date(q.createdAt).toLocaleDateString()}</p>
                      <p className="text-sm font-semibold text-zinc-900">{q.score}/{q.total} correct</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${q.score / q.total >= 0.8 ? "bg-emerald-100 text-emerald-700" : q.score / q.total >= 0.5 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>
                      {Math.round((q.score / q.total) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-zinc-900 mb-3">Quick Links</h3>
            <div className="space-y-1">
              {[
                { href: `/${locale}/marketplace`, label: "Discover new courses", icon: "search" as const },
                { href: `/${locale}/dashboard/flashcards`, label: "Review flashcards", icon: "flashcard" as const },
                { href: `/${locale}/dashboard/quiz`, label: "Take a quiz", icon: "star" as const },
              ].map((link) => (
                <Link key={link.label} href={link.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition-all">
                  <Icon name={link.icon} className="w-4 h-4 text-zinc-400" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
