import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const language = searchParams.get("language");
  const level = searchParams.get("level");
  const search = searchParams.get("search");
  const sort = searchParams.get("sort") || "newest";

  const where: any = { status: "PUBLISHED" };
  if (language) where.language = language;
  if (level) where.level = level;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  const orderBy: any =
    sort === "popular"
      ? { enrollments: { _count: "desc" } }
      : sort === "price-low"
      ? { price: "asc" }
      : sort === "price-high"
      ? { price: "desc" }
      : { createdAt: "desc" };

  const courses = await prisma.course.findMany({
    where,
    orderBy,
    include: {
      instructor: { select: { id: true, name: true, image: true } },
      _count: { select: { enrollments: true, reviews: true } },
    },
  });

  return NextResponse.json({ courses });
}
