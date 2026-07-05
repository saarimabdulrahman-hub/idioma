import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Icon } from "@/components/ui/Icons";
import { RecommendationsList } from "@/components/ai/RecommendationsList";
import Link from "next/link";

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await auth();
  const userId = (session?.user as any)?.id;

  const [enrollments, dueCards, totalCompleted, quizAttempts, recentProgress] = await Promise.all([
    prisma.enrollment.count({ where: { userId } }).catch(() => 0),
    prisma.sRSCard.count({ where: { userId, dueDate: { lte: new Date() } } }).catch(() => 0),
    prisma.lessonProgress.count({ where: { userId, completed: true } }).catch(() => 0),
    prisma.quizAttempt.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 10 }).catch(() => []),
    prisma.lessonProgress.findMany({
      where: { userId, completed: true },
      orderBy: { completedAt: "desc" },
      select: { completedAt: true },
    }).catch(() => []),
  ]);

  // Calculate accuracy from quiz attempts
  const totalQuizQuestions = quizAttempts.reduce((s, q) => s + q.total, 0);
  const totalCorrect = quizAttempts.reduce((s, q) => s + q.score, 0);
  const accuracy = totalQuizQuestions > 0 ? Math.round((totalCorrect / totalQuizQuestions) * 100) : 0;

  // Calculate streak from consecutive days with completed lessons
  let streak = 0;
  if (recentProgress.length > 0) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let checkDate = new Date(today);
    const activeDays = new Set(
      recentProgress.map((p) => {
        const d = new Date(p.completedAt!);
        d.setHours(0, 0, 0, 0);
        return d.getTime();
      })
    );
    while (activeDays.has(checkDate.getTime())) {
      streak++;
      checkDate = new Date(checkDate.getTime() - 86400000);
    }
  }

  // Weekly minutes (lessons completed this week * 5 min each)
  const oneWeekAgo = new Date(Date.now() - 7 * 86400000);
  const weeklyLessons = recentProgress.filter((p) => p.completedAt && new Date(p.completedAt) > oneWeekAgo).length;
  const weeklyMinutes = weeklyLessons * 5;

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

  const coursesWithProgress = await Promise.all(
    enrollmentsData.map(async (e) => {
      const totalLessons = e.course.sections.reduce((s, sec) => s + sec.lessons.length, 0);
      const completed = await prisma.lessonProgress.count({
        where: { userId, courseId: e.courseId, completed: true },
      }).catch(() => 0);
      return { ...e, totalLessons, completedLessons: completed, percent: totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0 };
    })
  );

  const quizAttempts = await prisma.quizAttempt.findMany({
    where: { userId }, orderBy: { createdAt: "desc" }, take: 5,
  }).catch(() => []);

  const FLAGS: Record<string, string> = { German: "🇩🇪", French: "🇫🇷", Spanish: "🇪🇸", Japanese: "🇯🇵", Italian: "🇮🇹" };

  return (
    <div className="space-y-6">
      {/* Hero Banner — Car Guys style */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-xl shadow-zinc-200">
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl translate-x-20 -translate-y-20" />
        <div className="absolute bottom-0 left-20 w-60 h-60 bg-teal-500/8 rounded-full blur-3xl -translate-x-10 translate-y-10" />

        <div className="relative">
          <p className="text-xs font-medium text-zinc-400 tracking-widest uppercase">Learning Command Center</p>
          <h1 className="text-3xl font-bold mt-2 tracking-tight">
            Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}
          </h1>

          <div className="flex flex-wrap items-center gap-6 mt-6">
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider">Courses enrolled</p>
              <p className="text-3xl font-bold">{enrollments}</p>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" />
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider">Lessons completed</p>
              <p className="text-3xl font-bold">{totalCompleted}</p>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" />
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider">Cards due</p>
              <p className="text-3xl font-bold text-amber-400">{dueCards}</p>
            </div>
            {totalCompleted > 0 && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                <span>↗</span>+{totalCompleted} lessons
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            <Link href={`/${locale}/marketplace`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/20 border border-white/10 transition-all">
              <Icon name="search" className="w-3.5 h-3.5" />
              Browse Courses
            </Link>
            {dueCards > 0 && (
              <Link href={`/${locale}/dashboard/flashcards`}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-zinc-300 text-sm font-medium hover:bg-white/10 border border-white/5 transition-all">
                <Icon name="flashcard" className="w-3.5 h-3.5" />
                Review Flashcards
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* KPI Row — Car Guys gradient icon style */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Enrolled Courses", value: enrollments, icon: "book" as const, gradient: "from-blue-500 to-blue-600", bg: "bg-blue-50", text: "text-blue-700", ring: "ring-blue-100", change: enrollments > 0 ? `+${enrollments}` : null },
          { label: "Due Today", value: dueCards, icon: "flashcard" as const, gradient: "from-amber-500 to-amber-600", bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-100", change: dueCards > 0 ? `${dueCards} cards` : "Clear!" },
          { label: "Completed", value: totalCompleted, icon: "check" as const, gradient: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-100", change: totalCompleted > 0 ? `+${totalCompleted}` : null },
          { label: "Accuracy", value: accuracy > 0 ? `${accuracy}%` : "—", icon: "star" as const, gradient: "from-teal-500 to-teal-600", bg: "bg-teal-50", text: "text-teal-700", ring: "ring-teal-100", change: accuracy > 0 ? `${totalQuizQuestions} Qs` : "No quizzes" },
        ].map((k) => (
          <div key={k.label}
            className="group relative overflow-hidden bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 hover:shadow-lg hover:-translate-y-0.5 hover:ring-2 hover:ring-teal-100 transition-all cursor-default">
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${k.gradient} opacity-[0.06] rounded-bl-3xl -translate-y-2 translate-x-2`} />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${k.gradient} flex items-center justify-center shadow-lg shadow-${k.gradient.split(" ")[0].replace("from-", "")}/30`}>
                  <Icon name={k.icon} className="w-[18px] h-[18px] text-white" />
                </div>
                {k.change && (
                  <span className={`text-xs font-semibold ${k.text} ${k.bg} px-2 py-0.5 rounded-full`}>{k.change}</span>
                )}
              </div>
              <p className="text-2xl font-bold text-zinc-900 tracking-tight">{k.value}</p>
              <p className="text-xs text-zinc-400 mt-1 font-medium">{k.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Course Progress (2/3) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-teal-600 to-teal-500" />
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-zinc-900">Course Progress</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Your learning journey</p>
            </div>
            <Link href={`/${locale}/marketplace`}
              className="text-xs font-medium text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full hover:bg-teal-100 transition-colors">
              Browse more
            </Link>
          </div>

          {coursesWithProgress.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="book" className="w-6 h-6 text-zinc-400" />
              </div>
              <p className="text-zinc-500 text-sm mb-4">Start your first course</p>
              <Link href={`/${locale}/marketplace`}
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20">
                Browse Courses <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {coursesWithProgress.map((e: any) => (
                <Link key={e.id} href={`/${locale}/dashboard/my-courses/${e.courseId}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-lg shrink-0 shadow-sm">
                    {FLAGS[e.course.language] || "📚"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-zinc-900 group-hover:text-teal-600 transition-colors truncate">{e.course.title}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{e.course.language} · Level {e.course.level} · {e.completedLessons}/{e.totalLessons} lessons</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-zinc-200 overflow-hidden">
                        <div className="h-1.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 transition-all" style={{ width: `${e.percent}%` }} />
                      </div>
                      <span className="text-xs font-semibold text-zinc-500 tabular-nums">{e.percent}%</span>
                    </div>
                  </div>
                  <Icon name="chevron-right" className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right — Daily Review + Quiz Activity + Quick Actions */}
        <div className="space-y-4">
          {/* Daily Review */}
          {dueCards > 0 ? (
            <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl border border-amber-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Icon name="flashcard" className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-700">Daily Review</h4>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">{dueCards} due</span>
              </div>
              <p className="text-4xl font-bold text-zinc-900">{dueCards}</p>
              <p className="text-xs text-zinc-400 mt-1 mb-4">flashcards waiting</p>
              <Link href={`/${locale}/dashboard/flashcards`}
                className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2.5 rounded-xl transition-all text-sm">
                Start Review →
              </Link>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200 shadow-sm p-5 text-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-2">
                <Icon name="check" className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-sm font-semibold text-emerald-700">All caught up!</p>
              <p className="text-xs text-emerald-500 mt-0.5">No flashcards due</p>
            </div>
          )}

          {/* Recent Quiz Activity */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5">
            <h4 className="text-sm font-semibold text-zinc-700 mb-3">Recent Quiz Activity</h4>
            {quizAttempts.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-xs text-zinc-500">No quiz attempts yet</p>
                <Link href={`/${locale}/dashboard/quiz`} className="text-xs font-medium text-teal-600 hover:text-teal-500 mt-1 inline-block">
                  Take your first quiz →
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {quizAttempts.map((q: any) => (
                  <div key={q.id} className="flex items-center justify-between py-2 border-b border-zinc-100 last:border-0">
                    <div>
                      <p className="text-xs text-zinc-500">{new Date(q.createdAt).toLocaleDateString()}</p>
                      <p className="text-sm font-semibold text-zinc-900">{q.score}/{q.total}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${q.score / q.total >= 0.8 ? "bg-emerald-50 text-emerald-600" : q.score / q.total >= 0.5 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"}`}>
                      {Math.round((q.score / q.total) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions — Car Guys style */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-teal-400 to-emerald-400" />
            <h4 className="text-sm font-semibold text-zinc-700 mb-3">Quick Actions</h4>
            <div className="space-y-2">
              {[
                { href: `/${locale}/marketplace`, label: "Discover Courses", icon: "search" as const, color: "border-teal-200 hover:bg-teal-50 hover:border-teal-300 text-teal-600", bg: "bg-teal-50" },
                { href: `/${locale}/dashboard/flashcards`, label: "Review Flashcards", icon: "flashcard" as const, color: "border-amber-200 hover:bg-amber-50 hover:border-amber-300 text-amber-600", bg: "bg-amber-50" },
                { href: `/${locale}/dashboard/quiz`, label: "Take a Quiz", icon: "star" as const, color: "border-violet-200 hover:bg-violet-50 hover:border-violet-300 text-violet-600", bg: "bg-violet-50" },
              ].map((action) => (
                <Link key={action.label} href={action.href}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border ${action.color} text-sm font-medium transition-all group`}>
                  <div className={`w-8 h-8 rounded-lg ${action.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Icon name={action.icon} className="w-3.5 h-3.5" />
                  </div>
                  {action.label}
                  <Icon name="chevron-right" className="w-3.5 h-3.5 ml-auto opacity-40 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Learning Goal + Streak row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Weekly Goal */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-emerald-500" />
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-teal-100 flex items-center justify-center">
                <Icon name="clock" className="w-3.5 h-3.5 text-teal-600" />
              </div>
              <h4 className="text-sm font-semibold text-zinc-700">Weekly Goal</h4>
            </div>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-600">60 min</span>
          </div>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-4xl font-bold text-zinc-900">{totalCompleted * 5}</span>
            <span className="text-sm text-zinc-400 mb-1">/ 60 min</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-zinc-100 overflow-hidden">
            <div className="h-2.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 transition-all" style={{ width: `${Math.min(100, (totalCompleted * 5 / 60) * 100)}%` }} />
          </div>
          <p className="text-xs text-zinc-400 mt-2">Learning this week</p>
        </div>

        {/* Daily Streak */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center">
                <span className="text-sm">🔥</span>
              </div>
              <h4 className="text-sm font-semibold text-zinc-700">Daily Streak</h4>
            </div>
          </div>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-4xl font-bold text-zinc-900">7</span>
            <span className="text-sm text-zinc-400 mb-1">days</span>
          </div>
          <div className="flex gap-1.5">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${i < 7 ? "bg-amber-100 text-amber-700" : "bg-zinc-100 text-zinc-400"}`}>
                {d}
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-400 mt-2">Keep it going! 🎯</p>
        </div>

        {/* Continue Last Lesson */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                <Icon name="book" className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <h4 className="text-sm font-semibold text-zinc-700">Jump Back In</h4>
            </div>
          </div>
          {coursesWithProgress.length > 0 ? (
            <Link href={`/${locale}/dashboard/my-courses/${coursesWithProgress[0].courseId}`}
              className="block bg-zinc-50 hover:bg-zinc-100 rounded-xl p-3 transition-colors group">
              <p className="text-sm font-semibold text-zinc-900 group-hover:text-teal-600 transition-colors truncate">
                {coursesWithProgress[0].course.title}
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                {coursesWithProgress[0].completedLessons}/{coursesWithProgress[0].totalLessons} lessons · {coursesWithProgress[0].percent}% complete
              </p>
              <span className="text-xs font-medium text-teal-600 mt-2 inline-flex items-center gap-1">
                Resume <Icon name="arrow-right" className="w-3 h-3" />
              </span>
            </Link>
          ) : (
            <div className="text-center py-4">
              <p className="text-xs text-zinc-500">Enroll in a course to start</p>
              <Link href={`/${locale}/marketplace`} className="text-xs font-medium text-teal-600 hover:text-teal-500 mt-1 inline-block">
                Browse courses →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* AI Recommendations */}
      <Recommendations locale={locale} />
    </div>
  );
}

function Recommendations({ locale }: { locale: string }) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 relative overflow-hidden mt-6">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-teal-500 to-violet-500" />
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-900">Recommended For You</h3>
          <p className="text-xs text-zinc-400 mt-0.5">Based on your learning history</p>
        </div>
      </div>
      <RecommendationsList locale={locale} />
    </div>
  );
}

