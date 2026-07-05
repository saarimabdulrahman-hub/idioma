import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }

  const userId = (session.user as any).id;

  // Dev-only: only demo user can enroll for free
  if (session.user?.email !== "demo@idioma.dev") {
    return NextResponse.json({ error: "Use Buy Now to purchase this course" }, { status: 403 });
  }

  const { courseId } = await req.json();

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) return NextResponse.json({ error: "Course not found" }, { status: 404 });

  const existing = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
  if (existing) return NextResponse.json({ enrolled: true, courseId });

  await prisma.enrollment.create({ data: { userId, courseId, price: 0 } });

  return NextResponse.json({ enrolled: true, courseId });
}
