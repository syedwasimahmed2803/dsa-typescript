import { describe, expect, it } from "vitest";
import { checkInclusion } from "./permutation-in-string";

describe("checkInclusion", () => {
  it("finds a permutation in the middle", () => {
    expect(checkInclusion("ab", "eidbaooo")).toBe(true);
  });
  it("rejects when letters are not contiguous", () => {
    expect(checkInclusion("ab", "eidboaoo")).toBe(false);
  });
  it("handles s1 longer than s2", () => {
    expect(checkInclusion("abc", "ab")).toBe(false);
  });
  it("respects letter counts", () => {
    expect(checkInclusion("aab", "abbab")).toBe(false);
    expect(checkInclusion("aab", "xbaay")).toBe(true);
  });
  it("finds a match at the very end", () => {
    expect(checkInclusion("adc", "dcda")).toBe(true);
  });
  it("is fast on large input (should be O(n))", () => {
    const s2 = "abcdefghij".repeat(20_000) + "zyx";
    const start = performance.now();
    expect(checkInclusion("xyz", s2)).toBe(true);
    expect(performance.now() - start).toBeLessThan(300);
  });
});
