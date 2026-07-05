import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { FlashcardsClient } from "./FlashcardsClient";
import { Icon } from "@/components/ui/Icons";

export default async function FlashcardsPage() {
  const session = await auth();
  const userId = (session?.user as any).id;

  const dueCards = await prisma.sRSCard
    .findMany({
      where: { userId, dueDate: { lte: new Date() } },
      orderBy: { dueDate: "asc" },
    })
    .catch(() => []);

  const totalCards = await prisma.sRSCard.count({ where: { userId } }).catch(() => 0);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
            <Icon name="flashcard" className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-zinc-900">Flashcards</h1>
            <p className="text-sm text-zinc-500">
              {dueCards.length} due today · {totalCards} total cards
            </p>
          </div>
        </div>
      </div>

      <FlashcardsClient
        cards={dueCards.map((c) => ({
          id: c.id, front: c.front, back: c.back,
          intervalDays: c.intervalDays, ease: c.ease, reps: c.reps,
        }))}
      />
    </div>
  );
}
