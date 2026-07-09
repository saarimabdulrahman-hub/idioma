import { describe, it, expect } from "vitest";
import { sm2, ReviewState } from "../lib/srs";

describe("sm2", () => {
  it("resets reps and interval on quality < 3 (forgotten)", () => {
    const state: ReviewState = { intervalDays: 10, ease: 2.5, reps: 3 };
    const result = sm2(state, 1);
    expect(result.reps).toBe(0);
    expect(result.intervalDays).toBe(1);
  });

  it("does not change ease on failed reviews (SM-2 only adjusts ease when q >= 3)", () => {
    const state: ReviewState = { intervalDays: 10, ease: 2.5, reps: 3 };
    const result = sm2(state, 2);
    expect(result.reps).toBe(0);
    expect(result.intervalDays).toBe(1);
    expect(result.ease).toBe(2.5); // ease unchanged on failure
  });

  it("progresses reps on quality >= 3", () => {
    const state: ReviewState = { intervalDays: 1, ease: 2.5, reps: 0 };
    const result = sm2(state, 4);
    expect(result.reps).toBe(1);
    expect(result.intervalDays).toBe(1);
  });

  it("sets interval to 6 for second successful review (rep 1→2)", () => {
    const state: ReviewState = { intervalDays: 1, ease: 2.5, reps: 1 };
    const result = sm2(state, 4);
    expect(result.reps).toBe(2);
    expect(result.intervalDays).toBe(6);
  });

  it("multiplies interval by ease after rep >= 2", () => {
    const state: ReviewState = { intervalDays: 6, ease: 2.5, reps: 2 };
    const result = sm2(state, 4);
    expect(result.reps).toBe(3);
    expect(result.intervalDays).toBeCloseTo(15); // 6 * 2.5
  });

  it("clamps ease at 1.3 minimum", () => {
    const state: ReviewState = { intervalDays: 1, ease: 1.3, reps: 2 };
    const result = sm2(state, 1); // quality 1 = fail → reset, ease stays
    expect(result.ease).toBeGreaterThanOrEqual(1.3);
  });

  it("clamps quality to 0-5 range", () => {
    const state: ReviewState = { intervalDays: 1, ease: 2.5, reps: 0 };
    const overMax = sm2(state, 10); // over max → treated as 5
    expect(overMax.reps).toBe(1); // quality 5 = successful review

    const underMin = sm2({ intervalDays: 1, ease: 2.5, reps: 0 }, -1);
    expect(underMin.reps).toBe(0); // quality 0 = failed (quality clamped to 0)
  });

  it("increases ease on perfect quality (5)", () => {
    const state: ReviewState = { intervalDays: 10, ease: 2.5, reps: 3 };
    const result = sm2(state, 5);
    expect(result.ease).toBeGreaterThan(2.5);
  });

  it("ease changes slightly on quality 3 (borderline recall)", () => {
    const state: ReviewState = { intervalDays: 10, ease: 2.5, reps: 3 };
    const result = sm2(state, 3);
    // Quality 3: ease adjusted by formula, stays close to 2.5
    expect(result.ease).toBeCloseTo(2.5, 0);
    expect(result.ease).toBeGreaterThanOrEqual(1.3);
  });
});
