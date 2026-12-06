import { describe, expect, it } from "vitest";
import { minSubArrayLen } from "./min-subarray-sum";

describe("minSubArrayLen", () => {
  it("solves the example", () => {
    expect(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])).toBe(2);
  });
  it("finds a single element", () => {
    expect(minSubArrayLen(4, [1, 4, 4])).toBe(1);
  });
  it("returns 0 when no subarray is big enough", () => {
    expect(minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1])).toBe(0);
  });
  it("can need the whole array", () => {
    expect(minSubArrayLen(15, [1, 2, 3, 4, 5])).toBe(5);
  });
  it("is fast on large input (should be O(n))", () => {
    const nums = Array.from({ length: 200_000 }, (_, i) => (i % 10) + 1);
    const start = performance.now();
    expect(minSubArrayLen(1_000, nums)).toBeGreaterThan(0);
    expect(performance.now() - start).toBeLessThan(200);
  });
});
