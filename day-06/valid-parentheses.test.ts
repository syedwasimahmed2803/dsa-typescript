import { describe, expect, it } from "vitest";
import { isValid } from "./valid-parentheses";

describe("isValid", () => {
  it("accepts simple pairs", () => {
    expect(isValid("()")).toBe(true);
    expect(isValid("()[]{}")).toBe(true);
  });
  it("accepts nesting", () => {
    expect(isValid("([{}])")).toBe(true);
    expect(isValid("{[]}()")).toBe(true);
  });
  it("rejects the wrong type", () => {
    expect(isValid("(]")).toBe(false);
  });
  it("rejects the wrong order", () => {
    expect(isValid("([)]")).toBe(false);
  });
  it("rejects unclosed and unopened brackets", () => {
    expect(isValid("((")).toBe(false);
    expect(isValid("))")).toBe(false);
    expect(isValid("(")).toBe(false);
    expect(isValid("]")).toBe(false);
  });
  it("accepts an empty string", () => {
    expect(isValid("")).toBe(true);
  });
});
