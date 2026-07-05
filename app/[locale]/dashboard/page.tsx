import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Icon } from "@/components/ui/Icons";
import Link from "next/link";

export default async function DashboardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await auth();
  const userId = (session?.user as any)?.id;

  const [enrollments, dueCards] = await Promise.all([
    prisma.enrollment.count({ where: { userId } }).catch(() => 0),
    prisma.sRSCard.count({ where: { userId, dueDate: { lte: new Date() } } }).catch(() => 0),
  ]);

  const recentEnrollments = await prisma.enrollment.findMany({
    where: { userId },
    include: { course: true },
    take: 3,
    orderBy: { purchasedAt: "desc" },
  }).catch(() => []);

  const totalCompleted = await prisma.lessonProgress.count({
    where: { userId, completed: true },
  }).catch(() => 0);

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <p className="text-sm text-zinc-500 font-medium mb-1">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
          Welcome back{session?.user?.name ? `, ${session.user.name.split(" ")[0]}` : ""} 👋
        </h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Enrolled", value: enrollments, sub: "courses", icon: "book" as const, color: "bg-blue-50 text-blue-600 border-blue-100" },
          { label: "Due Today", value: dueCards, sub: "cards", icon: "flashcard" as const, color: "bg-amber-50 text-amber-600 border-amber-100" },
          { label: "Completed", value: totalCompleted, sub: "lessons", icon: "check" as const, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
          { label: "Streak", value: 7, sub: "days", icon: "star" as const, color: "bg-teal-50 text-teal-600 border-teal-100" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} border bg-white rounded-2xl p-5 shadow-sm`}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-70">{stat.label}</p>
              <Icon name={stat.icon} className="w-4 h-4 opacity-50" />
            </div>
            <p className="text-3xl font-extrabold tracking-tight">{stat.value}</p>
            <p className="text-xs opacity-60 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-zinc-900 mb-1">Continue Learning</h2>
          <p className="text-sm text-zinc-500 mb-5">Pick up where you left off</p>
          {recentEnrollments.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="search" className="w-5 h-5 text-zinc-400" />
              </div>
              <p className="text-zinc-500 text-sm mb-4">No courses enrolled yet</p>
              <Link href={`/${locale}/marketplace`} className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20">
                Discover Courses <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnrollments.map((e: any) => (
                <Link key={e.id} href={`/dashboard/my-courses/${e.courseId}`} className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 hover:bg-zinc-100 transition-colors group">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center text-lg shrink-0">📚</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-zinc-900 group-hover:text-teal-600 transition-colors truncate">{e.course.title}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{e.course.language} · Level {e.course.level}</p>
                  </div>
                  <Icon name="chevron-right" className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-zinc-900 mb-1">Daily Review</h2>
          <p className="text-sm text-zinc-500 mb-5">Keep your memory fresh</p>
          {dueCards > 0 ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-amber-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <Icon name="flashcard" className="w-7 h-7 text-amber-500" />
              </div>
              <p className="text-3xl font-extrabold text-amber-600">{dueCards}</p>
              <p className="text-sm text-zinc-500 mt-1 mb-5">flashcards due today</p>
              <Link href={`/${locale}/dashboard/flashcards`} className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-amber-500/20">
                Start Review <Icon name="arrow-right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icon name="check" className="w-5 h-5 text-emerald-500" />
              </div>
              <p className="text-zinc-500 text-sm">All caught up! 🎉</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
