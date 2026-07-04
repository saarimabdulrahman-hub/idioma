import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <LibraryBackground />

      <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold tracking-tight">
          Idioma
        </Link>
      </header>

      <div className="relative z-10 w-full max-w-md px-4 py-24">
        <SignupForm />
      </div>
    </div>
  );
}
