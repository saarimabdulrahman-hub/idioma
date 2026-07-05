import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { chatWithAI, buildLanguageTutorPrompt } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { messages, language, level, lessonTitle, vocab } = await req.json();

  const systemPrompt = buildLanguageTutorPrompt(
    language || "the target",
    level || "A1",
    lessonTitle || "General",
    vocab || []
  );

  const allMessages = [
    { role: "system" as const, content: systemPrompt },
    ...(messages || []).map((m: any) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  ];

  const reply = await chatWithAI(allMessages);
  return NextResponse.json({ reply });
}
