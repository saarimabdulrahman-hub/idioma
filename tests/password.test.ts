import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword } from "../lib/password";

describe("hashPassword", () => {
  it("returns a string with salt:hash format", () => {
    const result = hashPassword("mypassword");
    expect(result).toContain(":");
    const [salt, hash] = result.split(":");
    expect(salt).toHaveLength(32); // 16 bytes hex = 32 chars
    expect(hash).toHaveLength(128); // 64 bytes hex = 128 chars
  });

  it("generates different hashes for the same password", () => {
    const h1 = hashPassword("mypassword");
    const h2 = hashPassword("mypassword");
    expect(h1).not.toBe(h2); // different salts
  });

  it("works with empty password", () => {
    const result = hashPassword("");
    expect(result).toContain(":");
  });

  it("works with special characters", () => {
    const result = hashPassword("p@ssw0rd!🤖🔥");
    expect(result).toContain(":");
  });
});

describe("verifyPassword", () => {
  it("returns true for correct password", () => {
    const hash = hashPassword("correct-horse-battery-staple");
    expect(verifyPassword("correct-horse-battery-staple", hash)).toBe(true);
  });

  it("returns false for incorrect password", () => {
    const hash = hashPassword("correct");
    expect(verifyPassword("wrong", hash)).toBe(false);
  });

  it("returns false for empty string", () => {
    const hash = hashPassword("correct");
    expect(verifyPassword("", hash)).toBe(false);
  });

  it("returns false for case mismatch", () => {
    const hash = hashPassword("Password");
    expect(verifyPassword("password", hash)).toBe(false);
  });

  it("handles long passwords", () => {
    const long = "a".repeat(1000);
    const hash = hashPassword(long);
    expect(verifyPassword(long, hash)).toBe(true);
  });
});
