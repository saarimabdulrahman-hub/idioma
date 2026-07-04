"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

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
      setError("Invalid email or password.");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 pb-32">
      <div className="bg-black/60 backdrop-blur-sm border border-zinc-700 rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Sign In</h2>
        {error && (
          <div className="bg-red-600/20 border border-red-600 text-red-400 rounded p-3 mb-4 text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            type="email"
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
        <div className="mt-4 text-center text-sm text-zinc-400">
          <a href="#" className="hover:underline">
            Forgot password?
          </a>
        </div>
        <div className="mt-6 text-center text-zinc-400 text-sm">
          New to Idioma?{" "}
          <a href="/signup" className="text-white hover:underline font-medium">
            Sign up now →
          </a>
        </div>
      </div>
    </div>
  );
}
