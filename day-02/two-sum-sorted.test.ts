import { describe, expect, it } from "vitest";
import { twoSumSorted } from "./two-sum-sorted";

describe("twoSumSorted", () => {
  it("finds the pair at the start", () => {
    expect(twoSumSorted([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });
  it("finds the pair at the ends", () => {
    expect(twoSumSorted([2, 3, 4], 6)).toEqual([0, 2]);
  });
  it("handles negatives", () => {
    expect(twoSumSorted([-3, -1, 0, 2, 5], -1)).toEqual([0, 3]);
  });
  it("handles duplicates", () => {
    expect(twoSumSorted([1, 3, 3, 8], 6)).toEqual([1, 2]);
  });
});
