import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { BuyButton } from "./BuyButton";

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { courseId } = await params;
  const session = await auth();
  const userId = (session?.user as any)?.id;

  const course = await prisma.course.findUnique({
    where: { id: courseId, status: "PUBLISHED" },
    include: {
      instructor: { select: { id: true, name: true, image: true } },
      sections: {
        orderBy: { order: "asc" },
        include: {
          lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } },
        },
      },
      _count: { select: { enrollments: true, reviews: true } },
    },
  });

  if (!course) notFound();

  const alreadyEnrolled = userId
    ? await prisma.enrollment.findUnique({
        where: { userId_courseId: { userId, courseId } },
      })
    : null;

  const totalLessons = course.sections.reduce(
    (sum, s) => sum + s.lessons.length,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main content */}
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <p className="text-zinc-400 mb-4">
          by {course.instructor.name} · {course.language} · Level {course.level} ·{" "}
          {course._count.enrollments} students
        </p>

        <div className="prose prose-invert max-w-none mb-8">
          <p>{course.description}</p>
        </div>

        {/* Curriculum */}
        <h2 className="text-xl font-bold mb-4">Curriculum</h2>
        <div className="space-y-2">
          {course.sections.map((section, i) => (
            <details key={section.id} className="bg-zinc-900 border border-zinc-800 rounded-lg">
              <summary className="px-5 py-3 cursor-pointer hover:bg-zinc-800/50 rounded-lg font-medium">
                Section {i + 1}: {section.title}{" "}
                <span className="text-zinc-500 text-sm ml-2">
                  ({section.lessons.length} lessons)
                </span>
              </summary>
              <div className="px-5 pb-3 space-y-1">
                {section.lessons.map((lesson, j) => (
                  <div
                    key={lesson.id}
                    className="flex items-center gap-2 text-sm text-zinc-400 py-1"
                  >
                    <span className="text-zinc-600">{j + 1}.</span>
                    {lesson.title}
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 sticky top-6">
          <div className="text-4xl font-bold mb-4">
            ${(course.price / 100).toFixed(2)}
          </div>

          {alreadyEnrolled ? (
            <a
              href={`/dashboard/my-courses/${course.id}`}
              className="block text-center bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded transition-colors w-full"
            >
              Go to Course →
            </a>
          ) : (
            <BuyButton courseId={course.id} userId={userId} />
          )}

          <ul className="mt-6 space-y-3 text-sm text-zinc-400">
            <li className="flex gap-2">
              <span>📚</span> {totalLessons} lessons
            </li>
            <li className="flex gap-2">
              <span>📝</span> {course.sections.length} sections
            </li>
            <li className="flex gap-2">
              <span>🌐</span> {course.language}
            </li>
            <li className="flex gap-2">
              <span>📊</span> Level {course.level}
            </li>
            <li className="flex gap-2">
              <span>♾️</span> Lifetime access
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
