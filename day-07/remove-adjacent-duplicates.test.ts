import { describe, expect, it } from "vitest";
import { removeDuplicates } from "./remove-adjacent-duplicates";

describe("removeDuplicates", () => {
  it("solves the example (removal creates a new pair)", () => {
    expect(removeDuplicates("abbaca")).toBe("ca");
  });
  it("can remove everything", () => {
    expect(removeDuplicates("abba")).toBe("");
  });
  it("leaves a string with no pairs alone", () => {
    expect(removeDuplicates("abc")).toBe("abc");
  });
  it("handles a run of three", () => {
    expect(removeDuplicates("aaa")).toBe("a");
  });
  it("handles a long chain of cancellations", () => {
    expect(removeDuplicates("azxxzy")).toBe("ay");
  });
  it("is fast on large input (should be O(n))", () => {
    const s = "ab".repeat(50_000) + "ba".repeat(50_000);
    const start = performance.now();
    expect(removeDuplicates(s)).toBe("");
    expect(performance.now() - start).toBeLessThan(300);
  });
});
