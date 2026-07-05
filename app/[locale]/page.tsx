import Link from "next/link";
import { LandingContent } from "@/components/landing/LandingContent";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <header className="sticky top-0 z-50 border-b" style={{ background: "var(--header-bg)", borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/${locale}`}>
            <Logo />
          </Link>

          <div className="flex items-center gap-3">
            <Link href={`/${locale}/teach`}
              className="text-sm font-medium hidden sm:block transition-colors"
              style={{ color: "var(--header-text)", opacity: 0.8 }}>
              Teach on Idioma
            </Link>
            <ThemeSwitcher />
            <LanguageSwitcher />
            <Link href={`/${locale}/login`}
              className="text-sm font-semibold px-4 py-2 rounded-lg border transition-all"
              style={{ color: "var(--header-text)", borderColor: "var(--border)" }}>
              Log in
            </Link>
            <Link href={`/${locale}/signup`}
              className="text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 px-4 py-2 rounded-lg transition-all">
              Sign up
            </Link>
          </div>
        </div>
      </header>

      <LandingContent />
    </div>
  );
}
