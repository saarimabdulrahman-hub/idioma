"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function BuyButton({
  courseId,
  userId,
}: {
  courseId: string;
  userId: string | undefined;
}) {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleBuy = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/stripe/course-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Payment is not configured yet. Stripe keys needed.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      {error && (
        <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-xl px-4 py-2 text-xs mb-3">
          {error}
        </div>
      )}
      {userId ? (
        <Button className="w-full" size="lg" onClick={handleBuy} disabled={loading}>
          {loading ? "Redirecting..." : "Buy Now"}
        </Button>
      ) : (
        <a
          href="/login"
          className="block text-center bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded transition-colors"
        >
          Sign In to Purchase
        </a>
      )}
    </>
  );
}
