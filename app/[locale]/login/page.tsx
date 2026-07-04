import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { Logo } from "@/components/landing/Logo";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex overflow-hidden">
      <LibraryBackground />

      <header className="absolute top-0 left-0 right-0 z-10 px-6 lg:px-12 py-5">
        <Link href="/">
          <Logo />
        </Link>
      </header>

      {/* Split layout */}
      <div className="relative z-10 flex w-full">
        {/* Left — branding */}
        <div className="hidden lg:flex w-[42%] flex-col justify-center px-16">
          <div className="max-w-md">
            <h2 className="text-5xl font-extrabold leading-tight tracking-tight mb-6"
              style={{ fontFamily: "var(--font-sora), sans-serif" }}>
              Pick up where
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-500">
                you left off.
              </span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Continue your language journey. Your courses, progress, and flashcards are waiting.
            </p>
            <div className="flex gap-6 mt-10 text-sm text-zinc-500">
              <span>✓ 1,000+ courses</span>
              <span>✓ 50+ languages</span>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="flex-1 flex items-center justify-center px-6 py-20 lg:px-12 lg:bg-zinc-950/30 lg:backdrop-blur-sm">
          <div className="w-full max-w-sm">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
