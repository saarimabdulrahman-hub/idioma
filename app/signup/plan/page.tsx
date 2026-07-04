import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { PlanSelector } from "@/components/auth/PlanSelector";

export default function PlanPage() {
  return (
    <div className="relative min-h-screen">
      <LibraryBackground />
      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold tracking-tight">
          Idioma
        </Link>
        <span className="text-zinc-400 text-sm">Step 2 of 3</span>
      </header>
      <PlanSelector />
    </div>
  );
}
