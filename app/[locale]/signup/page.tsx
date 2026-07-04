import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { SignupForm } from "@/components/auth/SignupForm";
import { Logo } from "@/components/landing/Logo";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <LibraryBackground />

      <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 lg:px-12 py-5">
        <Link href="/">
          <Logo />
        </Link>
      </header>

      <div className="relative z-10 w-full max-w-md px-4 py-24">
        <SignupForm />
      </div>
    </div>
  );
}
