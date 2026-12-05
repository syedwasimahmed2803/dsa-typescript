import { describe, expect, it } from "vitest";
import { maxProfit } from "./best-time-stock";

describe("maxProfit", () => {
  it("solves the example", () => {
    expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
  });
  it("returns 0 when prices only fall", () => {
    expect(maxProfit([7, 6, 4, 3, 1])).toBe(0);
  });
  it("must buy before selling (the max comes before the min)", () => {
    expect(maxProfit([9, 2, 4, 1])).toBe(2);
  });
  it("handles a single day", () => {
    expect(maxProfit([5])).toBe(0);
  });
  it("is fast on large input (should be O(n))", () => {
    const prices = Array.from({ length: 200_000 }, (_, i) => (i * 7919) % 10_000);
    const start = performance.now();
    maxProfit(prices);
    expect(performance.now() - start).toBeLessThan(200);
  });
});
