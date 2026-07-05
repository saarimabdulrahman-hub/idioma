import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ courses: [] });

  const userId = (session.user as any).id;

  // Get user's enrolled courses
  const enrollments = await prisma.enrollment.findMany({
    where: { userId },
    include: { course: true },
  }).catch(() => []);

  const enrolledIds = new Set(enrollments.map((e) => e.courseId));
  const languages = [...new Set(enrollments.map((e) => e.course.language))];
  const maxLevel = enrollments.reduce((max, e) => {
    const lv = e.course.level;
    if (lv > max) return lv;
    return max;
  }, "A1");

  // Recommend: same languages next level, or different languages same level
  const recommended = await prisma.course.findMany({
    where: {
      status: "PUBLISHED",
      id: { notIn: [...enrolledIds] },
      OR: [
        { language: { in: languages }, level: maxLevel },
        { language: { notIn: languages.length > 0 ? languages : ["none"] } },
      ],
    },
    include: {
      instructor: { select: { name: true } },
      _count: { select: { enrollments: true } },
    },
    take: 4,
    orderBy: { enrollments: { _count: "desc" } },
  }).catch(() => []);

  return NextResponse.json({ courses: recommended, reason: "Based on your learning history" });
}
