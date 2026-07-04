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
      className="flex flex-col items-center text-center max-w-3xl mx-auto px-4 pt-44 pb-20"
    >
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-[1.1] tracking-tight">
        Master any language.
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-400">
          On your terms.
        </span>
      </h1>

      <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed">
        Learn from expert instructors. Structured courses from beginner to
        advanced. Start your 14-day free trial today.
      </p>

      <div className="flex w-full max-w-lg gap-3">
        <div className="flex-1 relative">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-14 px-5 bg-zinc-900/80 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all text-base"
            onKeyDown={(e) => e.key === "Enter" && handleGetStarted()}
          />
        </div>
        <button
          onClick={handleGetStarted}
          className="h-14 px-8 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-all text-base whitespace-nowrap hover:shadow-lg hover:shadow-red-600/25 active:scale-[0.98]"
        >
          Get Started →
        </button>
      </div>

      <p className="text-xs text-zinc-600 mt-4">
        No credit card required · Cancel anytime
      </p>
    </motion.div>
  );
}
