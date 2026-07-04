import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { StatsCards } from "@/components/dashboard/StatsCards";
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

  const recentEnrollments = await prisma.enrollment.findMany({
    where: { userId },
    include: { course: true },
    take: 5,
    orderBy: { purchasedAt: "desc" },
  }).catch(() => []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <StatsCards
        enrolledCourses={enrollments}
        dueCards={dueCards}
        completedLessons={0}
        avgScore={0}
      />

      {/* Continue Learning */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Continue Learning</h2>
        {recentEnrollments.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center">
            <p className="text-zinc-400 mb-4">You haven&apos;t enrolled in any courses yet.</p>
            <Link
              href="/marketplace"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded transition-colors"
            >
              Browse Courses →
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {recentEnrollments.map((enrollment) => (
              <Link
                key={enrollment.id}
                href={`/dashboard/my-courses/${enrollment.courseId}`}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 hover:border-zinc-600 transition-colors flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold">{enrollment.course.title}</h3>
                  <p className="text-sm text-zinc-400">
                    {enrollment.course.language} · Level {enrollment.course.level}
                  </p>
                </div>
                <span className="text-red-500">Continue →</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
