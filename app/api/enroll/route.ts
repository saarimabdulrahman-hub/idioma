import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Sign in first" }, { status: 401 });
    }

    const { courseId } = await req.json();
    const userId = (session.user as any).id;

    // Dynamic import to avoid Prisma issues at module level
    const { prisma } = await import("@/lib/db");

    // Check if already enrolled
    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (existing) {
      return NextResponse.json({ enrolled: true, courseId, alreadyEnrolled: true });
    }

    // Look up the course
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Free courses (price = 0): enroll immediately
    if (course.price === 0) {
      await prisma.enrollment.create({
        data: { userId, courseId, price: 0 },
      });

      // Import course vocab as SRS cards for the new student
      const fullCourse = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
          sections: {
            include: { lessons: { include: { vocab: true } } },
          },
        },
      });

      if (fullCourse) {
        const vocabPairs = fullCourse.sections
          .flatMap((s) => s.lessons)
          .flatMap((l) => l.vocab)
          .map((v) => ({ front: v.word, back: v.translation }));

        if (vocabPairs.length > 0) {
          await prisma.sRSCard.createMany({
            data: vocabPairs.map((v) => ({
              userId,
              front: v.front,
              back: v.back,
              dueDate: new Date(),
              lastReview: new Date(),
            })),
          });
        }
      }

      return NextResponse.json({ enrolled: true, courseId });
    }

    // Paid courses: tell frontend to trigger Stripe checkout
    return NextResponse.json(
      { requiresPayment: true, courseId, message: "This course requires payment" },
      { status: 402 }
    );
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Server error" }, { status: 500 });
  }
}
