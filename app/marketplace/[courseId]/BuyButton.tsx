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

  const handleBuy = async () => {
    setLoading(true);
    const res = await fetch("/api/stripe/course-checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <>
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
