import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { Hero } from "@/components/landing/Hero";
import { LoginCard } from "@/components/landing/LoginCard";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <LibraryBackground />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 lg:px-10 py-5">
        <Link href="/" className="text-red-600 text-3xl font-extrabold tracking-tight">
          Idioma
        </Link>
        <div className="flex items-center gap-5">
          <Link
            href="/teach"
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Teach on Idioma
          </Link>
          <select className="bg-transparent border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-zinc-400 focus:outline-none cursor-pointer">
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
      <div className="relative z-10 flex items-center gap-4 max-w-md mx-auto px-4 pb-8">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
        <span className="text-zinc-500 text-sm font-medium">or</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
      </div>

      {/* Login */}
      <LoginCard />
    </div>
  );
}
