export interface ReviewState {
  intervalDays: number;
  ease: number;
  reps: number;
}

/**
 * SM-2 spaced repetition algorithm.
 * quality: 0 (complete blackout) to 5 (perfect recall).
 */
export function sm2(review: ReviewState, quality: number): ReviewState {
  const q = Math.max(0, Math.min(5, quality));
  const r: ReviewState = {
    intervalDays: review.intervalDays,
    ease: review.ease,
    reps: review.reps,
  };

  if (q < 3) {
    r.reps = 0;
    r.intervalDays = 1;
  } else {
    r.reps += 1;
    if (r.reps === 1) {
      r.intervalDays = 1;
    } else if (r.reps === 2) {
      r.intervalDays = 6;
    } else {
      r.intervalDays = r.intervalDays * r.ease;
    }
    r.ease = Math.max(
      1.3,
      r.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    );
  }

  return r;
}
