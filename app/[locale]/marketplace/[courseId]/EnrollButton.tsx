"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function EnrollButton({ courseId, userId, locale }: { courseId: string; userId: string | undefined; locale: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (!userId) return null;

  const handleEnroll = async () => {
    setLoading(true);
    const res = await fetch("/api/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId }),
    });
    const data = await res.json();
    if (data.enrolled) {
      router.push(`/${locale}/dashboard/my-courses/${courseId}`);
    }
    setLoading(false);
  };

  return (
    <button
      onClick={handleEnroll}
      disabled={loading}
      className="flex items-center justify-center gap-2 w-full border-2 border-teal-300 text-teal-600 hover:bg-teal-50 font-semibold px-6 py-3 rounded-xl transition-all text-sm"
    >
      {loading ? "Enrolling..." : "Enroll Free (Demo)"}
    </button>
  );
}
