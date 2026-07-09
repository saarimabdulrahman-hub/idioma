"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { Logo } from "@/components/landing/Logo";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [resetUrl, setResetUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const locale = useLocale();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, locale }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.status === 429) {
      setError(data.error || "Too many requests. Please wait.");
      return;
    }

    if (data.resetUrl) {
      setResetUrl(data.resetUrl);
    }
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/"><Logo /></Link>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-8">
          {!sent ? (
            <>
              <h1 className="text-2xl font-bold text-zinc-900 mb-2">Forgot password?</h1>
              <p className="text-zinc-500 text-sm mb-6">
                Enter your email and we&apos;ll send you a reset link.
              </p>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-4 text-sm">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-12 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all text-sm"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20"
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="text-center">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📧</span>
                </div>
                <h1 className="text-2xl font-bold text-zinc-900 mb-2">Check your email</h1>
                <p className="text-zinc-500 text-sm mb-6">
                  If an account exists for {email}, we&apos;ve sent a reset link.
                </p>
                {resetUrl && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 text-left">
                    <p className="text-xs text-amber-700 font-semibold mb-2">DEV MODE — Reset URL:</p>
                    <a href={resetUrl} className="text-xs text-teal-600 break-all hover:underline">
                      {resetUrl}
                    </a>
                  </div>
                )}
                <Link href="/login" className="text-sm text-teal-600 hover:text-teal-500 font-medium">
                  ← Back to login
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
