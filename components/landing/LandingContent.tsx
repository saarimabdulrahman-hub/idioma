"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";

export function LandingContent() {
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();

  // New user
  const [signupEmail, setSignupEmail] = useState("");

  // Returning user
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGetStarted = () => {
    if (signupEmail.trim()) {
      router.push(`/${locale}/signup?email=${encodeURIComponent(signupEmail)}`);
    } else {
      router.push(`/${locale}/signup`);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email: loginEmail,
      password: loginPassword,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError(t("login.error"));
    } else {
      router.push(`/${locale}/dashboard`);
    }
  };

  const inputClass =
    "w-full h-12 px-4 bg-zinc-800/60 border border-zinc-700/60 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-red-500/40 focus:ring-2 focus:ring-red-500/10 transition-all text-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-5xl mx-auto px-4 pt-24 sm:pt-32 pb-24"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-1.5 text-xs font-medium text-red-400 mb-6"
        >
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
          {t("hero.badge")}
        </motion.div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight"
          style={{ fontFamily: "var(--font-sora), sans-serif" }}
        >
          {t("hero.line1")}
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-500 to-rose-500">
            {t("hero.line2")}
          </span>
        </h1>

        <p className="text-base sm:text-lg text-zinc-400 mt-6 max-w-xl mx-auto leading-relaxed">
          {t("hero.subtitle")}
        </p>
      </div>

      {/* Two-column cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* New user card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-zinc-900/50 backdrop-blur-2xl border border-zinc-800/40 rounded-3xl p-7 shadow-2xl shadow-black/30"
        >
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
            New here?
          </p>
          <h2 className="text-2xl font-bold mb-1">{t("signup.title")}</h2>
          <p className="text-sm text-zinc-400 mb-6">{t("signup.subtitle")}</p>

          <div className="space-y-3">
            <input
              type="email"
              placeholder={t("hero.placeholder")}
              value={signupEmail}
              onChange={(e) => setSignupEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGetStarted()}
              className={inputClass}
            />
            <button
              onClick={handleGetStarted}
              className="w-full h-12 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 active:scale-[0.99]"
            >
              {t("hero.cta")}
            </button>
          </div>

          <div className="flex items-center gap-5 mt-6 text-xs text-zinc-600">
            <span>✓ {t("hero.trust1")}</span>
            <span>✓ {t("hero.trust2")}</span>
          </div>
        </motion.div>

        {/* Returning user card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-zinc-900/50 backdrop-blur-2xl border border-zinc-800/40 rounded-3xl p-7 shadow-2xl shadow-black/30"
        >
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
            Already a user?
          </p>
          <h2 className="text-2xl font-bold mb-1">{t("login.welcome")}</h2>
          <p className="text-sm text-zinc-400 mb-6">Pick up where you left off.</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-red-600/10 border border-red-600/20 text-red-400 rounded-xl px-4 py-3 mb-4 text-xs"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSignIn} className="space-y-3">
            <input
              type="email"
              placeholder={t("login.emailPlaceholder")}
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
              className={inputClass}
            />
            <input
              type="password"
              placeholder={t("login.passwordPlaceholder")}
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
              className={inputClass}
            />
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-zinc-400 cursor-pointer">
                <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800 accent-red-600" />
                {t("login.remember")}
              </label>
              <a href="#" className="text-zinc-500 hover:text-red-400 transition-colors">
                {t("login.forgot")}
              </a>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 active:scale-[0.99] mt-1"
            >
              {loading ? t("login.signingIn") : t("login.signIn")}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Trust row */}
      <p className="text-center text-xs text-zinc-600 mt-8">
        {t("hero.trust3")}
      </p>
    </motion.div>
  );
}
