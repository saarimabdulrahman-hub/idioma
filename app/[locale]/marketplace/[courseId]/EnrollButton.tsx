"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function EnrollButton({ courseId, userId, locale }: { courseId: string; userId: string | undefined; locale: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (!userId) return null;

  const [error, setError] = useState("");

  const handleEnroll = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.enrolled) {
        router.push(`/${locale}/dashboard/my-courses/${courseId}`);
      } else {
        setError(data.error || "Failed to enroll. Try again.");
      }
    } catch {
      setError("Something went wrong.");
    }
    setLoading(false);
  };

  return (
    <>
      {error && <div className="bg-amber-50 border border-amber-200 text-amber-700 rounded-xl px-4 py-2 text-xs mb-3">{error}</div>}
      <button
        onClick={handleEnroll}
        disabled={loading}
        className="flex items-center justify-center gap-2 w-full border-2 border-teal-300 text-teal-600 hover:bg-teal-50 font-semibold px-6 py-3 rounded-xl transition-all text-sm"
      >
        {loading ? "Enrolling..." : "Enroll Free (Demo)"}
      </button>
    </>
  );
}
