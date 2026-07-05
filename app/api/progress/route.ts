import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const { lessonId, courseId } = await req.json();

  const existing = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId, lessonId } },
  });

  if (existing) {
    const updated = await prisma.lessonProgress.update({
      where: { id: existing.id },
      data: { completed: !existing.completed, completedAt: existing.completed ? null : new Date() },
    });
    return NextResponse.json({ progress: updated });
  }

  const progress = await prisma.lessonProgress.create({
    data: { userId, lessonId, courseId, completed: true, completedAt: new Date() },
  });

  return NextResponse.json({ progress });
}

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  const progress = await prisma.lessonProgress.findMany({
    where: { userId, ...(courseId ? { courseId } : {}) },
  });

  // For each course, calculate stats
  const courseIds = [...new Set(progress.map((p) => p.courseId))];
  const stats = await Promise.all(
    courseIds.map(async (cid) => {
      const total = await prisma.lesson.count({
        where: { section: { courseId: cid } },
      });
      const completed = progress.filter((p) => p.courseId === cid && p.completed).length;
      return { courseId: cid, total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
    })
  );

  return NextResponse.json({ progress, stats });
}
