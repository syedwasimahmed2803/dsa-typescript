import { describe, expect, it } from "vitest";
import { isPalindrome } from "./valid-palindrome";

describe("isPalindrome", () => {
  it("ignores case, spaces and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });
  it("rejects a non-palindrome", () => {
    expect(isPalindrome("race a car")).toBe(false);
  });
  it("treats an empty or symbols-only string as a palindrome", () => {
    expect(isPalindrome(" ")).toBe(true);
    expect(isPalindrome(".,")).toBe(true);
  });
  it("counts digits as characters", () => {
    expect(isPalindrome("0P")).toBe(false);
    expect(isPalindrome("12a21")).toBe(true);
  });
});
