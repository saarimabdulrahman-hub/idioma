import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { Hero } from "@/components/landing/Hero";
import { LoginCard } from "@/components/landing/LoginCard";
import { Logo } from "@/components/landing/Logo";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <LibraryBackground />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-5">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/teach"
            className="text-sm text-zinc-400 hover:text-white transition-colors font-medium"
          >
            Teach on Idioma
          </Link>
          <select className="bg-zinc-900/60 border border-zinc-700/50 rounded-lg px-3 py-1.5 text-sm text-zinc-400 hover:text-white focus:outline-none cursor-pointer transition-colors">
            <option>English</option>
            <option>Deutsch</option>
            <option>Español</option>
            <option>Français</option>
          </select>
        </div>
      </header>

      {/* Hero */}
      <Hero />

      {/* Divider */}
      <div className="relative z-10 flex items-center gap-5 max-w-md mx-auto px-4 pb-10">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent" />
        <span className="text-zinc-600 text-xs font-semibold uppercase tracking-widest">or</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent" />
      </div>

      {/* Login */}
      <LoginCard />
    </div>
  );
}
