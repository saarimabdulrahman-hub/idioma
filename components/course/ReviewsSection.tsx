"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/components/ui/Icons";

interface Review {
  id: string; rating: number; comment: string | null; createdAt: string;
  user: { id: string; name: string | null; image: string | null };
}

export function ReviewsSection({ courseId }: { courseId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [average, setAverage] = useState(0);
  const [count, setCount] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchReviews = () => {
    fetch(`/api/reviews?courseId=${courseId}`)
      .then((r) => r.json())
      .then((data) => {
        setReviews(data.reviews || []);
        setAverage(data.average || 0);
        setCount(data.count || 0);
        setLoading(false);
      });
  };

  useEffect(() => { fetchReviews(); }, [courseId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, rating, comment: comment || null }),
    });

    const data = await res.json();
    setSubmitting(false);

    if (!res.ok) {
      setError(data.error || "Failed to submit review");
    } else {
      setSuccess(true);
      setComment("");
      fetchReviews();
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold text-zinc-900 mb-2">Student Reviews</h2>

      {/* Rating summary */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-1">
          <span className="text-3xl font-extrabold text-zinc-900">{average > 0 ? average.toFixed(1) : "—"}</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Icon key={s} name="star" className={`w-4 h-4 ${s <= Math.round(average) ? "text-amber-500" : "text-zinc-300"}`} />
            ))}
          </div>
        </div>
        <span className="text-sm text-zinc-500">({count} {count === 1 ? "review" : "reviews"})</span>
      </div>

      {/* Review form */}
      <form onSubmit={handleSubmit} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 mb-6">
        <h3 className="font-semibold text-zinc-900 mb-3">Write a Review</h3>

        {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-2 mb-3 text-sm">{error}</div>}
        {success && <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-xl px-4 py-2 mb-3 text-sm">Review submitted! Thank you.</div>}

        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((s) => (
            <button key={s} type="button" onClick={() => setRating(s)}
              className={`p-0.5 transition-all ${s <= rating ? "scale-110" : "opacity-50 grayscale"}`}>
              <Icon name="star" className={`w-6 h-6 ${s <= rating ? "text-amber-500 fill-current" : "text-zinc-300"}`} />
            </button>
          ))}
        </div>

        <textarea value={comment} onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this course..." rows={3}
          className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all text-sm resize-none mb-3" />

        <button type="submit" disabled={submitting}
          className="bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl transition-all text-sm shadow-lg shadow-teal-500/20">
          {submitting ? "Submitting..." : "Submit Review"}
        </button>
      </form>

      {/* Review list */}
      {loading ? (
        <div className="text-sm text-zinc-500">Loading reviews...</div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-8 bg-zinc-50 rounded-2xl border border-zinc-200">
          <p className="text-zinc-500 text-sm">No reviews yet. Be the first!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-xs font-bold">
                    {(r.user.name || "U")[0].toUpperCase()}
                  </div>
                  <span className="font-semibold text-sm text-zinc-900">{r.user.name || "Anonymous"}</span>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Icon key={s} name="star" className={`w-3.5 h-3.5 ${s <= r.rating ? "text-amber-500 fill-current" : "text-zinc-300"}`} />
                  ))}
                </div>
              </div>
              {r.comment && <p className="text-sm text-zinc-600 leading-relaxed">{r.comment}</p>}
              <p className="text-xs text-zinc-400 mt-2">{new Date(r.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
