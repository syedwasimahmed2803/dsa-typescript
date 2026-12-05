import { describe, expect, it } from "vitest";
import { maxArea } from "./container-most-water";

describe("maxArea", () => {
  it("solves the example", () => {
    expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
  });
  it("handles two lines", () => {
    expect(maxArea([1, 1])).toBe(1);
  });
  it("handles a tall middle", () => {
    expect(maxArea([4, 3, 2, 1, 4])).toBe(16);
  });
  it("is fast on large input (should be O(n))", () => {
    const height = Array.from({ length: 100_000 }, (_, i) => (i * 7919) % 10_000);
    const start = performance.now();
    maxArea(height);
    expect(performance.now() - start).toBeLessThan(200);
  });
});
