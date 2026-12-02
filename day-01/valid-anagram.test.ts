import { describe, expect, it } from "vitest";
import { isAnagram } from "./valid-anagram";

describe("isAnagram", () => {
  it("recognises an anagram", () => {
    expect(isAnagram("anagram", "nagaram")).toBe(true);
  });
  it("rejects different letters", () => {
    expect(isAnagram("rat", "car")).toBe(false);
  });
  it("rejects different lengths", () => {
    expect(isAnagram("a", "ab")).toBe(false);
  });
  it("rejects same letters with different counts", () => {
    expect(isAnagram("aacc", "ccac")).toBe(false);
  });
  it("treats two empty strings as anagrams", () => {
    expect(isAnagram("", "")).toBe(true);
  });
});
