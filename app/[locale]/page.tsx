import Link from "next/link";
import { LandingContent } from "@/components/landing/LandingContent";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      {/* Header — Udemy style */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/teach"
              className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors font-medium hidden sm:block"
            >
              Teach on Idioma
            </Link>
            <LanguageSwitcher />
            <Link
              href="/login"
              className="text-sm font-semibold text-zinc-700 hover:text-zinc-900 px-4 py-2 rounded-lg border border-zinc-300 hover:border-zinc-400 transition-all"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 px-4 py-2 rounded-lg transition-all"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <LandingContent />
    </div>
  );
}
