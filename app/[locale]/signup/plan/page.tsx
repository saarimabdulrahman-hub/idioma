import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { PlanSelector } from "@/components/auth/PlanSelector";
import { Logo } from "@/components/landing/Logo";

export default function PlanPage() {
  return (
    <div className="relative min-h-screen">
      <LibraryBackground />
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-5">
        <Link href="/">
          <Logo />
        </Link>
        <span className="text-sm text-zinc-500 font-medium bg-zinc-900/60 border border-zinc-700/50 px-3 py-1.5 rounded-lg">
          Step 2 of 3
        </span>
      </header>
      <PlanSelector />
    </div>
  );
}
