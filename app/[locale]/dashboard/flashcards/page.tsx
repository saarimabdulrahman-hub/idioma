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

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
          <Icon name="flashcard" className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Flashcards</h1>
          <p className="text-sm text-slate-400">
            Spaced repetition · {dueCards.length} cards due today
          </p>
        </div>
      </div>

      <FlashcardsClient
        cards={dueCards.map((c) => ({
          id: c.id,
          front: c.front,
          back: c.back,
          intervalDays: c.intervalDays,
          ease: c.ease,
          reps: c.reps,
        }))}
      />
    </div>
  );
}
