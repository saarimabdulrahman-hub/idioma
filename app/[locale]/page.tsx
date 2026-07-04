import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { Hero } from "@/components/landing/Hero";
import { LoginCard } from "@/components/landing/LoginCard";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <LibraryBackground />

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
          <LanguageSwitcher />
        </div>
      </header>

      <Hero />
      <LoginCard />
    </div>
  );
}
