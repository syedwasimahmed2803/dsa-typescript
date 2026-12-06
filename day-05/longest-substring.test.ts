import { describe, expect, it } from "vitest";
import { lengthOfLongestSubstring } from "./longest-substring";

describe("lengthOfLongestSubstring", () => {
  it("solves abcabcbb", () => {
    expect(lengthOfLongestSubstring("abcabcbb")).toBe(3);
  });
  it("solves bbbbb", () => {
    expect(lengthOfLongestSubstring("bbbbb")).toBe(1);
  });
  it("solves pwwkew (substring, not subsequence)", () => {
    expect(lengthOfLongestSubstring("pwwkew")).toBe(3);
  });
  it("handles empty string and spaces", () => {
    expect(lengthOfLongestSubstring("")).toBe(0);
    expect(lengthOfLongestSubstring(" ")).toBe(1);
  });
  it("handles a repeat far back (abba)", () => {
    expect(lengthOfLongestSubstring("abba")).toBe(2);
  });
  it("is fast on large input (should be O(n))", () => {
    const s = "abcdefghijklmnopqrstuvwxyz".repeat(10_000);
    const start = performance.now();
    expect(lengthOfLongestSubstring(s)).toBe(26);
    expect(performance.now() - start).toBeLessThan(300);
  });
});
