import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { cardId, intervalDays, ease, reps } = await req.json();

  const nextDue = new Date(Date.now() + intervalDays * 24 * 60 * 60 * 1000);

  await prisma.sRSCard.update({
    where: { id: cardId },
    data: {
      intervalDays,
      ease,
      reps,
      dueDate: nextDue,
      lastReview: new Date(),
    },
  });

  return NextResponse.json({ success: true });
}
