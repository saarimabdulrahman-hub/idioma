"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";

export function Hero() {
  const [email, setEmail] = useState("");
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();

  const handleGetStarted = () => {
    if (email.trim()) {
      router.push(`/${locale}/signup?email=${encodeURIComponent(email)}`);
    } else {
      router.push(`/${locale}/signup`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center text-center max-w-3xl mx-auto px-4 pt-36 sm:pt-44 pb-16 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="inline-flex items-center gap-2 bg-red-600/10 border border-teal-600/20 rounded-full px-4 py-1.5 text-xs font-medium text-teal-400 mb-8"
      >
        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse" />
        {t("hero.badge")}
      </motion.div>

      <h1
        className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-[1.08] tracking-tight"
        style={{ fontFamily: "var(--font-sora), sans-serif" }}
      >
        {t("hero.line1")}
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-500 to-emerald-500">
          {t("hero.line2")}
        </span>
      </h1>

      <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
        {t("hero.subtitle")}
      </p>

      <div className="flex w-full max-w-lg gap-3">
        <div className="flex-1 relative">
          <input
            type="email"
            placeholder={t("hero.placeholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGetStarted()}
            className="w-full h-14 px-5 bg-navy-900/70 border border-navy-700/50 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/30 focus:ring-4 focus:ring-teal-500/10 transition-all text-base"
          />
        </div>
        <button
          onClick={handleGetStarted}
          className="h-14 px-8 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-2xl transition-all text-base whitespace-nowrap hover:shadow-xl hover:shadow-teal-600/25 active:scale-[0.98]"
        >
          {t("hero.cta")}
        </button>
      </div>

      <div className="flex items-center gap-6 mt-8 text-xs text-slate-600">
        <span>✓ {t("hero.trust1")}</span>
        <span>✓ {t("hero.trust2")}</span>
        <span>✓ {t("hero.trust3")}</span>
      </div>
    </motion.div>
  );
}
