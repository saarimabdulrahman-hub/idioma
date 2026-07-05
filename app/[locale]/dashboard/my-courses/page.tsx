import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Icon } from "@/components/ui/Icons";

export default async function MyCoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await auth();
  const userId = (session?.user as any).id;

  const enrollments = await prisma.enrollment.findMany({
    where: { userId },
    include: {
      course: {
        include: {
          sections: { include: { lessons: { select: { id: true } } } },
          instructor: { select: { name: true } },
        },
      },
    },
    orderBy: { purchasedAt: "desc" },
  }).catch(() => []);

  // Get progress for each course
  const coursesWithProgress = await Promise.all(
    enrollments.map(async (e) => {
      const totalLessons = e.course.sections.reduce((s, sec) => s + sec.lessons.length, 0);
      const completed = await prisma.lessonProgress.count({
        where: { userId, courseId: e.courseId, completed: true },
      }).catch(() => 0);
      return { ...e, totalLessons, completedLessons: completed, percent: totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0 };
    })
  );

  const FLAGS: Record<string, string> = { German: "🇩🇪", French: "🇫🇷", Spanish: "🇪🇸", Japanese: "🇯🇵", Italian: "🇮🇹" };

  const inProgress = coursesWithProgress.filter((c) => c.percent < 100);
  const completed = coursesWithProgress.filter((c) => c.percent === 100);

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900">My Courses</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {enrollments.length} {enrollments.length === 1 ? "course" : "courses"} enrolled
            {inProgress.length > 0 && ` · ${inProgress.length} in progress`}
            {completed.length > 0 && ` · ${completed.length} completed`}
          </p>
        </div>
        <Link href={`/${locale}/marketplace`}
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20">
          <Icon name="search" className="w-3.5 h-3.5" />
          Browse Courses
        </Link>
      </div>

      {enrollments.length === 0 ? (
        /* Empty state */
        <div className="bg-white border border-zinc-200 rounded-2xl p-16 text-center shadow-sm">
          <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Icon name="book" className="w-7 h-7 text-teal-500" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900 mb-2">No courses yet</h2>
          <p className="text-zinc-500 mb-6 max-w-sm mx-auto">
            Start your language learning journey. Browse our marketplace to find the perfect course.
          </p>
          <Link href={`/${locale}/marketplace`}
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20">
            Browse Courses <Icon name="arrow-right" className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <>
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-2xl font-extrabold text-zinc-900">{enrollments.length}</p>
              <p className="text-xs text-zinc-500 mt-1">Total Courses</p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-2xl font-extrabold text-teal-600">{inProgress.length}</p>
              <p className="text-xs text-zinc-500 mt-1">In Progress</p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 text-center shadow-sm">
              <p className="text-2xl font-extrabold text-emerald-600">{completed.length}</p>
              <p className="text-xs text-zinc-500 mt-1">Completed</p>
            </div>
          </div>

          {/* Course cards */}
          <div className="space-y-3">
            {coursesWithProgress.map((enrollment) => {
              const course = enrollment.course;
              return (
                <Link
                  key={enrollment.id}
                  href={`/${locale}/dashboard/my-courses/${course.id}`}
                  className="group block bg-white border border-zinc-200 rounded-2xl p-5 hover:shadow-md hover:border-zinc-300 transition-all shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-2xl shrink-0 shadow-sm">
                      {FLAGS[course.language] || "📚"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-zinc-900 group-hover:text-teal-600 transition-colors">
                            {course.title}
                          </h3>
                          <p className="text-xs text-zinc-500 mt-0.5">
                            {course.instructor?.name || "Instructor"} · {course.language} · Level {course.level}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-4">
                          {enrollment.percent === 100 ? (
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600">
                              Completed
                            </span>
                          ) : enrollment.percent > 0 ? (
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-600">
                              {enrollment.percent}%
                            </span>
                          ) : (
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-600">
                              Start
                            </span>
                          )}
                          <Icon name="chevron-right" className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 transition-colors" />
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${enrollment.percent === 100 ? "bg-emerald-500" : "bg-teal-500"}`}
                            style={{ width: `${enrollment.percent}%` }}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1.5">
                        {enrollment.completedLessons}/{enrollment.totalLessons} lessons
                        {enrollment.percent > 0 && enrollment.percent < 100 && ` · ${enrollment.totalLessons - enrollment.completedLessons} remaining`}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
