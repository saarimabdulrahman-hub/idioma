import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icons";
import { BuyButton } from "./BuyButton";
import { ReviewsSection } from "@/components/course/ReviewsSection";

interface PageProps {
  params: Promise<{ courseId: string }>;
}

const FLAGS: Record<string, string> = {
  German: "🇩🇪", French: "🇫🇷", Spanish: "🇪🇸",
  Japanese: "🇯🇵", Italian: "🇮🇹",
};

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

  const totalLessons = course.sections.reduce((sum, s) => sum + s.lessons.length, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main content */}
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{FLAGS[course.language] || "📚"}</span>
          <span className="text-xs font-bold bg-navy-800 px-2.5 py-1 rounded-lg text-slate-300">
            {course.level}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight mb-1">{course.title}</h1>
        <p className="text-slate-400 mb-8">
          by {course.instructor.name} · {course._count.enrollments} students
        </p>

        <div className="prose prose-invert max-w-none mb-10">
          <p className="text-slate-300 leading-relaxed">{course.description}</p>
        </div>

        {/* Curriculum */}
        <h2 className="text-xl font-bold mb-4">Curriculum</h2>
        <div className="space-y-2">
          {course.sections.map((section, i) => (
            <details
              key={section.id}
              className="group bg-navy-900/60 border border-navy-800/50 rounded-2xl overflow-hidden"
            >
              <summary className="px-5 py-4 cursor-pointer hover:bg-navy-800/30 font-medium flex items-center justify-between">
                <span>
                  <span className="text-slate-500 mr-2">0{i + 1}</span>
                  {section.title}
                </span>
                <span className="text-xs text-slate-500 ml-3">
                  {section.lessons.length} lessons
                  <Icon name="chevron-right" className="w-3.5 h-3.5 inline ml-1 group-open:rotate-90 transition-transform" />
                </span>
              </summary>
              <div className="px-5 pb-3 space-y-0.5">
                {section.lessons.map((lesson, j) => (
                  <div key={lesson.id} className="flex items-center gap-3 text-sm text-slate-400 py-1.5 px-3 rounded-lg hover:bg-navy-800/30">
                    <span className="text-slate-600 text-xs w-5">{j + 1}</span>
                    {lesson.title}
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>

        {/* Reviews */}
        <ReviewsSection courseId={courseId} />
      </div>

      {/* Sidebar */}
      <div>
        <div className="bg-navy-900/60 backdrop-blur-sm border border-navy-800/50 rounded-2xl p-6 sticky top-6">
          <div className="text-5xl font-extrabold tracking-tight mb-1">
            ${(course.price / 100).toFixed(2)}
          </div>
          <p className="text-xs text-slate-500 mb-6">One-time payment · Lifetime access</p>

          {alreadyEnrolled ? (
            <a
              href={`/dashboard/my-courses/${course.id}`}
              className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm"
            >
              Go to Course
              <Icon name="arrow-right" className="w-4 h-4" />
            </a>
          ) : (
            <BuyButton courseId={course.id} userId={userId} />
          )}

          <div className="mt-6 space-y-3 text-sm">
            {[
              { icon: "book" as const, text: `${totalLessons} lessons` },
              { icon: "globe" as const, text: course.language },
              { icon: "clock" as const, text: `Level ${course.level}` },
              { icon: "check" as const, text: "Lifetime access" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-slate-400">
                <Icon name={icon} className="w-4 h-4 text-slate-500" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
