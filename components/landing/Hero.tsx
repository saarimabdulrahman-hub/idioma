"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export function Hero() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleGetStarted = () => {
    if (email.trim()) {
      router.push(`/signup?email=${encodeURIComponent(email)}`);
    } else {
      router.push("/signup");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center text-center max-w-3xl mx-auto px-4 pt-36 sm:pt-44 pb-16 sm:pb-20"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-1.5 text-xs font-medium text-red-400 mb-8"
      >
        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
        14-day free trial — no credit card required
      </motion.div>

      <h1
        className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-[1.08] tracking-tight"
        style={{ fontFamily: "var(--font-sora), sans-serif" }}
      >
        Master any language.
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-500 to-rose-500">
          At your own pace.
        </span>
      </h1>

      <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed">
        Learn from world-class instructors. Structured courses, smart flashcards,
        and real progress tracking — all in one place.
      </p>

      {/* CTA */}
      <div className="flex w-full max-w-lg gap-3">
        <div className="flex-1 relative">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGetStarted()}
            className="w-full h-14 px-5 bg-zinc-900/70 border border-zinc-700/50 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:border-red-500/30 focus:ring-4 focus:ring-red-500/10 transition-all text-base"
          />
        </div>
        <button
          onClick={handleGetStarted}
          className="h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-2xl transition-all text-base whitespace-nowrap hover:shadow-xl hover:shadow-red-600/25 active:scale-[0.98]"
        >
          Get Started →
        </button>
      </div>

      {/* Trust signals */}
      <div className="flex items-center gap-6 mt-8 text-xs text-zinc-600">
        <span>✓ No credit card</span>
        <span>✓ Cancel anytime</span>
        <span>✓ 1,000+ courses</span>
      </div>
    </motion.div>
  );
}
