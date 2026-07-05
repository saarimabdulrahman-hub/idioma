"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Logo } from "@/components/landing/Logo";

export function SignupForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [password, setPassword] = useState("");
  const role = searchParams.get("role") || "STUDENT";
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Signup failed.");
      setLoading(false);
      return;
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Account created but sign-in failed.");
    } else {
      router.push(`/${locale}/dashboard`);
    }
  };

  const inputClass =
    "w-full h-12 px-4 bg-navy-800/60 border border-navy-700/60 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/40 focus:ring-2 focus:ring-teal-500/10 transition-all text-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-navy-900/50 backdrop-blur-2xl border border-navy-800/40 rounded-3xl p-8 shadow-2xl shadow-black/30"
    >
      <div className="text-center mb-8">
        <Logo className="text-2xl" />
        <p className="text-slate-500 text-sm mt-2">Start learning today.</p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="bg-red-600/10 border border-teal-600/20 text-teal-400 rounded-xl px-4 py-3 mb-5 text-sm"
        >
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
            {t("signup.name")}
          </label>
          <input
            type="text"
            placeholder={t("signup.namePlaceholder")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
            {t("signup.email")}
          </label>
          <input
            type="email"
            placeholder={t("signup.emailPlaceholder")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
            {t("signup.password")}
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={t("signup.passwordPlaceholder")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
              className={`${inputClass} pr-12`}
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
        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-teal-600/20 active:scale-[0.99] mt-2"
        >
          {loading ? "..." : t("signup.cta")}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-navy-800/50 text-center">
        <p className="text-sm text-slate-500">
          {t("signup.hasAccount")}{" "}
          <a
            href={`/${locale}/login`}
            className="text-teal-400 hover:text-teal-300 font-semibold transition-colors"
          >
            {t("signup.signIn")}
          </a>
        </p>
      </div>
    </motion.div>
  );
}
