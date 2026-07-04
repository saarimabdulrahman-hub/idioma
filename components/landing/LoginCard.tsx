"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Logo } from "@/components/landing/Logo";

export function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const t = useTranslations();
  const locale = useLocale();

  const handleLogin = async (e: React.FormEvent) => {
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
    "w-full h-12 px-4 bg-zinc-800/60 border border-zinc-700/60 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-red-500/40 focus:ring-2 focus:ring-red-500/10 transition-all text-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="max-w-md mx-auto px-4 pb-32"
    >
      <div className="bg-zinc-900/50 backdrop-blur-2xl border border-zinc-800/40 rounded-3xl p-8 shadow-2xl shadow-black/30">
        <div className="text-center mb-8">
          <Logo className="text-2xl" />
          <p className="text-zinc-500 text-sm mt-2">{t("login.welcome")}</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="bg-red-600/10 border border-red-600/20 text-red-400 rounded-xl px-4 py-3 mb-5 text-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
              {t("login.email")}
            </label>
            <input
              type="email"
              placeholder={t("login.emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
              {t("login.password")}
            </label>
            <input
              type="password"
              placeholder={t("login.passwordPlaceholder")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-zinc-400 cursor-pointer">
              <input type="checkbox" className="rounded border-zinc-600 bg-zinc-800 accent-red-600" />
              {t("login.remember")}
            </label>
            <a href="#" className="text-zinc-500 hover:text-red-400 transition-colors font-medium">
              {t("login.forgot")}
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-red-600/20 active:scale-[0.99] mt-2"
          >
            {loading ? t("login.signingIn") : t("login.signIn")}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-zinc-800/50 text-center">
          <p className="text-sm text-zinc-500">
            {t("login.newTo")}{" "}
            <a
              href={`/${locale}/signup`}
              className="text-red-400 hover:text-red-300 font-semibold transition-colors ml-0.5"
            >
              {t("login.createAccount")}
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
