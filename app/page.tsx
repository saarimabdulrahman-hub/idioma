import Link from "next/link";
import { BackgroundImage } from "@/components/landing/BackgroundImage";
import { Hero } from "@/components/landing/Hero";
import { LoginCard } from "@/components/landing/LoginCard";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <BackgroundImage />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold tracking-tight">
          Idioma
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/teach"
            className="text-sm text-zinc-300 hover:text-white transition-colors"
          >
            Teach on Idioma
          </Link>
          <select className="bg-transparent border border-zinc-600 rounded px-2 py-1 text-sm text-zinc-300">
            <option>English</option>
            <option>Deutsch</option>
            <option>Español</option>
            <option>Français</option>
          </select>
        </div>
      </header>

      {/* Hero for new users */}
      <Hero />

      {/* Divider */}
      <div className="relative z-10 flex items-center gap-4 max-w-md mx-auto px-4 pb-8">
        <div className="flex-1 h-px bg-zinc-700" />
        <span className="text-zinc-500 text-sm">or</span>
        <div className="flex-1 h-px bg-zinc-700" />
      </div>

      {/* Login for existing users */}
      <LoginCard />
    </div>
  );
}
