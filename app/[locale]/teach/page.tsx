import Link from "next/link";
import { LibraryBackground } from "@/components/landing/LibraryBackground";
import { Button } from "@/components/ui/Button";

export default function TeachPage() {
  return (
    <div className="relative min-h-screen">
      <LibraryBackground />

      <header className="relative z-10 flex items-center justify-between px-8 py-4">
        <Link href="/" className="text-red-600 text-3xl font-bold tracking-tight">
          Idioma
        </Link>
        <Link href="/" className="text-sm text-slate-300 hover:text-white transition-colors">
          Back to Idioma
        </Link>
      </header>

      <div className="relative z-10 max-w-3xl mx-auto px-4 pt-32 pb-16 text-center">
        <h1 className="text-5xl font-extrabold mb-6 leading-tight">
          Teach What You Know.
          <br />
          <span className="text-red-500">Earn What You Deserve.</span>
        </h1>
        <p className="text-xl text-slate-300 mb-8 max-w-xl mx-auto">
          Create courses in any language, set your own prices, and reach
          students worldwide. We handle payments, you focus on teaching.
        </p>

        <div className="flex justify-center gap-4 mb-16">
          <Link href="/signup?role=INSTRUCTOR">
            <Button size="lg">Become an Instructor →</Button>
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="lg">Sign In</Button>
          </Link>
        </div>

        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {[
            {
              step: "1",
              title: "Create Your Course",
              desc: "Use our course builder to add sections, lessons, vocabulary, and exercises. Upload videos or write rich text content.",
            },
            {
              step: "2",
              title: "Set Your Price",
              desc: "You decide what your course is worth. We handle all payments via Stripe and pay you monthly.",
            },
            {
              step: "3",
              title: "Earn & Grow",
              desc: "You keep 85% of every sale. Track your earnings, students, and growth from your instructor dashboard.",
            },
          ].map((item) => (
            <div key={item.step} className="bg-black/40 border border-navy-700 rounded-lg p-6">
              <div className="text-red-500 text-2xl font-bold mb-3">{item.step}</div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
