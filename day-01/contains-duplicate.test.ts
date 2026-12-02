import { describe, expect, it } from "vitest";
import { containsDuplicate } from "./contains-duplicate";

describe("containsDuplicate", () => {
  it("detects a duplicate", () => {
    expect(containsDuplicate([1, 2, 3, 1])).toBe(true);
  });
  it("returns false when all values are distinct", () => {
    expect(containsDuplicate([1, 2, 3, 4])).toBe(false);
  });
  it("handles an empty array", () => {
    expect(containsDuplicate([])).toBe(false);
  });
  it("handles many repeats", () => {
    expect(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])).toBe(true);
  });
});
