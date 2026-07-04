import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { Icon } from "@/components/ui/Icons";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const [enrollments, dueCards] = await Promise.all([
    prisma.enrollment.count({ where: { userId } }).catch(() => 0),
    prisma.sRSCard.count({
      where: { userId, dueDate: { lte: new Date() } },
    }).catch(() => 0),
  ]);

  const recentEnrollments = await prisma.enrollment
    .findMany({
      where: { userId },
      include: { course: true },
      take: 5,
      orderBy: { purchasedAt: "desc" },
    })
    .catch(() => []);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
          <p className="text-zinc-400 text-sm mt-1">
            Welcome back, {session?.user?.name || "Learner"}
          </p>
        </div>
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 text-sm active:scale-[0.98]"
        >
          <Icon name="search" className="w-4 h-4" />
          Browse Courses
        </Link>
      </div>

      <StatsCards
        enrolledCourses={enrollments}
        dueCards={dueCards}
        completedLessons={0}
        avgScore={0}
      />

      {/* Continue Learning */}
      <div className="mt-10">
        <h2 className="text-lg font-bold mb-4">Continue Learning</h2>
        {recentEnrollments.length === 0 ? (
          <div className="bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="book" className="w-7 h-7 text-zinc-500" />
            </div>
            <p className="text-zinc-400 mb-4">You haven&apos;t enrolled in any courses yet.</p>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 text-sm"
            >
              Browse Courses
              <Icon name="arrow-right" className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {recentEnrollments.map((enrollment) => (
              <Link
                key={enrollment.id}
                href={`/dashboard/my-courses/${enrollment.courseId}`}
                className="group bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-5 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold group-hover:text-red-400 transition-colors">
                      {enrollment.course.title}
                    </h3>
                    <p className="text-sm text-zinc-500 mt-0.5">
                      {enrollment.course.language} · Level {enrollment.course.level}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-red-500 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Continue
                    <Icon name="chevron-right" className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      {dueCards > 0 && (
        <div className="mt-8 bg-amber-500/5 border border-amber-500/20 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
              <Icon name="flashcard" className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="font-semibold text-amber-400">{dueCards} flashcards due today</p>
              <p className="text-sm text-zinc-400">Keep your streak going!</p>
            </div>
          </div>
          <Link
            href="/dashboard/flashcards"
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-all"
          >
            Review Now
          </Link>
        </div>
      )}
    </div>
  );
}
