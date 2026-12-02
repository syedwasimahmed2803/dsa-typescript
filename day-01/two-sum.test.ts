import { describe, expect, it } from "vitest";
import { twoSum } from "./two-sum";

describe("twoSum", () => {
  it("finds the pair at the start", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });
  it("finds a pair that is not adjacent", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });
  it("handles duplicate values", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });
  it("handles negative numbers", () => {
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
  });
  it("is fast on large input (should be O(n))", () => {
    const n = 200_000;
    const nums = Array.from({ length: n }, (_, i) => i);
    const start = performance.now();
    expect(twoSum(nums, n * 2 - 3)).toEqual([n - 2, n - 1]);
    expect(performance.now() - start).toBeLessThan(200);
  });
});
