import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Sign in first" }, { status: 401 });
    }

    if (session.user?.email !== "demo@idioma.dev") {
      return NextResponse.json({ error: "Use Buy Now to purchase" }, { status: 403 });
    }

    const { courseId } = await req.json();

    // Dynamic import to avoid Prisma issues at module level
    const { prisma } = await import("@/lib/db");
    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: (session.user as any).id, courseId } },
      create: { userId: (session.user as any).id, courseId, price: 0 },
      update: {},
    });

    return NextResponse.json({ enrolled: true, courseId });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Server error" }, { status: 500 });
  }
}
