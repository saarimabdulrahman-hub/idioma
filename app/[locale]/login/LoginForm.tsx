"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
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
    "w-full h-12 px-4 bg-navy-800/50 border border-navy-700/60 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-red-500/40 focus:ring-2 focus:ring-red-500/10 transition-all text-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Mobile-only branding */}
      <div className="lg:hidden mb-8">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="text-slate-400 text-sm mt-1">Pick up where you left off.</p>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Sign in to Idioma</h1>
        <p className="text-slate-400 text-sm mt-1">
          Don&apos;t have an account?{" "}
          <a
            href={`/${locale}/signup`}
            className="text-red-400 hover:text-red-300 font-medium transition-colors"
          >
            Create one →
          </a>
        </p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-6 text-sm"
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
            {t("login.email")}
          </label>
          <input
            type="email"
            placeholder={t("login.emailPlaceholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
            {t("login.password")}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={t("login.passwordPlaceholder")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors text-xs font-medium"
              tabIndex={-1}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-slate-600 bg-navy-800 accent-red-600"
            />
            {t("login.remember")}
          </label>
          <a
            href={`/${locale}/forgot-password`}
            className="text-slate-400 hover:text-teal-400 transition-colors font-medium"
          >
            {t("login.forgot")}
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all shadow-lg shadow-teal-500/20 hover:shadow-xl hover:shadow-teal-500/30 active:scale-[0.98] mt-2"
        >
          {loading ? t("login.signingIn") : t("login.signIn")}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-navy-800" />
        <span className="text-xs text-slate-600 uppercase tracking-wider">or continue with</span>
        <div className="flex-1 h-px bg-navy-800" />
      </div>

      {/* Social buttons (non-functional, but adds premium feel) */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Google", icon: "G" },
          { label: "Apple", icon: "" },
          { label: "GitHub", icon: "⌥" },
        ].map(({ label, icon }) => (
          <button
            key={label}
            type="button"
            disabled
            className="h-11 flex items-center justify-center gap-2 bg-navy-800/50 border border-navy-700/40 rounded-xl text-sm text-slate-400 opacity-60 cursor-not-allowed transition-all"
          >
            <span className="text-base font-medium">{icon}</span>
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
