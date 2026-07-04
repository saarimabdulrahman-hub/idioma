import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default async function TeachOverviewPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const [courses, totalEnrollments] = await Promise.all([
    prisma.course.findMany({
      where: { instructorId: userId },
      include: { _count: { select: { enrollments: true } } },
      orderBy: { createdAt: "desc" },
    }).catch(() => []),
    prisma.enrollment.count({
      where: { course: { instructorId: userId } },
    }).catch(() => 0),
  ]);

  const totalRevenue = courses.reduce((sum, c) => sum + c.price * c._count.enrollments, 0);

  const stats = [
    { label: "Total Courses", value: courses.length, icon: "📚" },
    { label: "Total Students", value: totalEnrollments, icon: "👥" },
    { label: "Revenue", value: `$${(totalRevenue / 100).toFixed(0)}`, icon: "💰" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Instructor Dashboard</h1>
        <Link href="/dashboard/teach/courses/new">
          <Button>+ New Course</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-navy-900 border border-navy-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400 text-sm">{s.label}</p>
              <span className="text-xl">{s.icon}</span>
            </div>
            <p className="text-3xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">My Courses</h2>
      {courses.length === 0 ? (
        <div className="bg-navy-900 border border-navy-800 rounded-lg p-12 text-center">
          <p className="text-slate-400 mb-4">You haven&apos;t created any courses yet.</p>
          <Link href="/dashboard/teach/courses/new">
            <Button>Create Your First Course →</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-navy-900 border border-navy-800 rounded-lg p-5 flex items-center justify-between"
            >
              <div>
                <h3 className="font-semibold">{course.title}</h3>
                <p className="text-sm text-slate-400 mt-1">
                  {course.language} · Level {course.level} · {course._count.enrollments} students ·{" "}
                  <span className={course.status === "PUBLISHED" ? "text-green-400" : "text-yellow-400"}>
                    {course.status}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/dashboard/teach/courses/${course.id}/edit`}>
                  <Button variant="ghost" size="sm">Edit</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
