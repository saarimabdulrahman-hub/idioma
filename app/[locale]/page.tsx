import Link from "next/link";
import { useTranslations } from "next-intl";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { Hero } from "@/components/landing/Hero";
import { LoginCard } from "@/components/landing/LoginCard";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default function Home() {
  const t = useTranslations();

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
            {t("header.teach")}
          </Link>
          <LanguageSwitcher />
        </div>
      </header>

      <Hero />

      <div className="relative z-10 flex items-center gap-5 max-w-md mx-auto px-4 pb-10">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent" />
        <span className="text-zinc-600 text-xs font-semibold uppercase tracking-widest">
          {t("divider")}
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent" />
      </div>

      <LoginCard />
    </div>
  );
}
