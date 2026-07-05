import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

interface RouteParams {
  params: Promise<{ courseId: string }>;
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { courseId } = await params;
  const body = await req.json();

  // Only allow updating own courses
  const existing = await prisma.course.findUnique({ where: { id: courseId } });
  if (!existing || existing.instructorId !== (session.user as any).id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Update basic course fields
  const { title, language, level, description, price, status, sections } = body;
  await prisma.course.update({
    where: { id: courseId },
    data: {
      ...(title !== undefined && { title }),
      ...(language !== undefined && { language }),
      ...(level !== undefined && { level }),
      ...(description !== undefined && { description }),
      ...(price !== undefined && { price }),
      ...(status !== undefined && { status }),
    },
  });

  // Save sections and lessons if provided
  if (sections && Array.isArray(sections)) {
    // Delete old sections (cascade deletes lessons, vocab, exercises)
    await prisma.section.deleteMany({ where: { courseId } });

    for (const [si, section] of sections.entries()) {
      const created = await prisma.section.create({
        data: {
          courseId,
          title: section.title || "Untitled Section",
          order: si,
        },
      });

      if (section.lessons && Array.isArray(section.lessons)) {
        for (const [li, lesson] of section.lessons.entries()) {
          await prisma.lesson.create({
            data: {
              sectionId: created.id,
              title: lesson.title || "Untitled Lesson",
              content: lesson.content || "",
              videoUrl: lesson.videoUrl || null,
              order: li,
              vocab: lesson.vocab?.length > 0 ? {
                create: lesson.vocab.map((v: any) => ({ word: v.word, translation: v.translation })),
              } : undefined,
              exercises: lesson.exercises?.length > 0 ? {
                create: lesson.exercises.map((e: any) => ({ prompt: e.prompt, answerKey: e.answerKey || "" })),
              } : undefined,
            },
          });
        }
      }
    }
  }

  // Return updated course
  const updated = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      sections: {
        orderBy: { order: "asc" },
        include: { lessons: { orderBy: { order: "asc" }, include: { vocab: true, exercises: true } } },
      },
    },
  });

  return NextResponse.json({ course: updated });
}
