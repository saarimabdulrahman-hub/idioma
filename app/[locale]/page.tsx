import Link from "next/link";
import { LandingContent } from "@/components/landing/LandingContent";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/${locale}`}>
            <Logo />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href={`/${locale}/teach`}
              className="text-sm text-slate-300 hover:text-white transition-colors font-medium hidden sm:block"
            >
              Teach on Idioma
            </Link>
            <LanguageSwitcher />
            <Link
              href={`/${locale}/login`}
              className="text-sm font-semibold text-slate-200 hover:text-white px-4 py-2 rounded-lg border border-slate-600 hover:border-slate-400 transition-all"
            >
              Log in
            </Link>
            <Link
              href={`/${locale}/signup`}
              className="text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 px-4 py-2 rounded-lg transition-all"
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
