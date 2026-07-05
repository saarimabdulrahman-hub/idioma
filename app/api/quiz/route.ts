import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  if (!courseId) {
    return NextResponse.json({ error: "courseId required" }, { status: 400 });
  }

  // Get all vocab from course
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      sections: {
        include: {
          lessons: {
            include: { vocab: true, exercises: true },
          },
        },
      },
    },
  });

  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  // Gather all vocab pairs
  const allVocab = course.sections.flatMap((s) =>
    s.lessons.flatMap((l) => l.vocab)
  );

  if (allVocab.length === 0) {
    return NextResponse.json({ error: "No vocabulary in this course" }, { status: 400 });
  }

  // Generate quiz questions
  const shuffled = [...allVocab].sort(() => Math.random() - 0.5).slice(0, 10);

  const questions = shuffled.map((v) => {
    const isReverse = Math.random() > 0.5;
    const wrongOptions = allVocab
      .filter((w) => w.id !== v.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => (isReverse ? w.word : w.translation));

    return {
      id: v.id,
      question: isReverse ? `What is the German word for "${v.translation}"?` : `What does "${v.word}" mean?`,
      options: [...wrongOptions, isReverse ? v.word : v.translation].sort(() => Math.random() - 0.5),
      answer: isReverse ? v.word : v.translation,
    };
  });

  return NextResponse.json({ questions, courseTitle: course.title });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = (session.user as any).id;
  const { courseId, score, total } = await req.json();

  const attempt = await prisma.quizAttempt.create({
    data: { userId, courseId, score, total },
  });

  return NextResponse.json({ attempt });
}
