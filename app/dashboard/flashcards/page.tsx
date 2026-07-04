import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { FlashcardsClient } from "./FlashcardsClient";

export default async function FlashcardsPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const dueCards = await prisma.sRSCard.findMany({
    where: { userId, dueDate: { lte: new Date() } },
    orderBy: { dueDate: "asc" },
  }).catch(() => []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Flashcards</h1>
      <p className="text-zinc-400 mb-6">Spaced repetition review. Cards due: {dueCards.length}</p>
      <FlashcardsClient cards={dueCards.map((c) => ({
        id: c.id,
        front: c.front,
        back: c.back,
        intervalDays: c.intervalDays,
        ease: c.ease,
        reps: c.reps,
      }))} />
    </div>
  );
}
