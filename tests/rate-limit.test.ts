import { describe, it, expect } from "vitest";
import { rateLimit } from "../lib/rate-limit";

describe("rateLimit", () => {
  it("allows first request", () => {
    const key = "test:" + Math.random();
    const result = rateLimit(key, 5, 60000);
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(4);
  });

  it("blocks after exceeding limit", () => {
    const key = "test:" + Math.random();
    for (let i = 0; i < 10; i++) {
      rateLimit(key, 10, 60000);
    }
    const result = rateLimit(key, 10, 60000);
    expect(result.allowed).toBe(false);
    expect(result.remaining).toBe(0);
  });

  it("tracks different keys independently", () => {
    const r1 = rateLimit("test:a", 1, 60000);
    const r2 = rateLimit("test:b", 1, 60000);
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
  });

  it("allows exactly up to the limit", () => {
    const key = "test:" + Math.random();
    const limit = 3;
    for (let i = 0; i < limit; i++) {
      const result = rateLimit(key, limit, 60000);
      expect(result.allowed).toBe(true);
    }
    const blocked = rateLimit(key, limit, 60000);
    expect(blocked.allowed).toBe(false);
  });

  it("returns correct remaining count", () => {
    const key = "test:" + Math.random();
    let result = rateLimit(key, 5, 60000);
    expect(result.remaining).toBe(4);
    result = rateLimit(key, 5, 60000);
    expect(result.remaining).toBe(3);
    result = rateLimit(key, 5, 60000);
    expect(result.remaining).toBe(2);
  });

  it("uses default values", () => {
    const key = "test:" + Math.random();
    const result = rateLimit(key);
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(9); // default limit 10, first request
  });
});
