import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name } = await req.json();
  const userId = (session.user as any).id;

  await prisma.user.update({
    where: { id: userId },
    data: { name },
  });

  return NextResponse.json({ success: true });
}
