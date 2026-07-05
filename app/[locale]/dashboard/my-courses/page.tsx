import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function MyCoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const session = await auth();
  const userId = (session?.user as any).id;

  const enrollments = await prisma.enrollment.findMany({
    where: { userId },
    include: {
      course: {
        include: {
          sections: {
            include: { lessons: { select: { id: true } } },
          },
        },
      },
    },
    orderBy: { purchasedAt: "desc" },
  }).catch(() => []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Courses</h1>

      {enrollments.length === 0 ? (
        <div className="bg-navy-900 border border-navy-800 rounded-lg p-12 text-center">
          <p className="text-slate-400 text-lg mb-4">
            You haven&apos;t enrolled in any courses yet.
          </p>
          <Link
            href={`/${locale}/marketplace`}
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded transition-colors"
          >
            Browse Courses →
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {enrollments.map((enrollment) => {
            const course = enrollment.course;
            const totalLessons = course.sections.reduce(
              (sum, s) => sum + s.lessons.length,
              0
            );
            return (
              <Link
                key={enrollment.id}
                href={`/dashboard/my-courses/${course.id}`}
                className="bg-navy-900 border border-navy-800 rounded-lg p-5 hover:border-slate-600 transition-colors flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    {course.language} · Level {course.level} · {totalLessons} lessons
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-red-500 font-medium">Continue →</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
