import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default async function TeachCoursesPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const courses = await prisma.course.findMany({
    where: { instructorId: userId },
    include: { _count: { select: { enrollments: true, sections: true } } },
    orderBy: { createdAt: "desc" },
  }).catch(() => []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Courses</h1>
        <Link href="/dashboard/teach/courses/new">
          <Button>+ New Course</Button>
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="bg-navy-900 border border-navy-800 rounded-lg p-12 text-center">
          <p className="text-slate-400 mb-4">No courses yet.</p>
          <Link href="/dashboard/teach/courses/new">
            <Button>Create Your First Course →</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {courses.map((course) => (
            <div key={course.id} className="bg-navy-900 border border-navy-800 rounded-lg p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    {course.language} · Level {course.level} · {course._count.sections} sections ·{" "}
                    {course._count.enrollments} students
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/dashboard/teach/courses/${course.id}/edit`}>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </Link>
                  <Link href={`/marketplace/${course.id}`}>
                    <Button variant="ghost" size="sm">View</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
