import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import { LessonViewer } from "./LessonViewer";

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CourseViewerPage({ params }: PageProps) {
  const { courseId } = await params;
  const session = await auth();
  const userId = (session?.user as any).id;

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId, courseId } },
  });

  if (!enrollment) redirect("/dashboard/my-courses");

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      sections: {
        orderBy: { order: "asc" },
        include: {
          lessons: {
            orderBy: { order: "asc" },
            include: {
              vocab: true,
              exercises: true,
            },
          },
        },
      },
    },
  });

  if (!course) notFound();

  const allLessons = course.sections.flatMap((s) => s.lessons);
  const firstLesson = allLessons[0];

  return <LessonViewer course={course} firstLessonId={firstLesson?.id} />;
}
