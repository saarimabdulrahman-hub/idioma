"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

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
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto px-4 pt-40 pb-16">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight">
        Master Any Language.
        <br />
        On Your Terms.
      </h1>
      <p className="text-lg md:text-xl text-zinc-300 mb-8 max-w-lg">
        Learn from expert instructors. Structured courses from beginner to
        advanced. Start your 14-day free trial.
      </p>
      <div className="flex w-full max-w-md gap-2">
        <Input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1"
        />
        <Button size="lg" onClick={handleGetStarted}>
          Get Started →
        </Button>
      </div>
    </div>
  );
}
