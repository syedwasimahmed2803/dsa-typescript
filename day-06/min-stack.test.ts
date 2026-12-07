import { describe, expect, it } from "vitest";
import { MinStack } from "./min-stack";

describe("MinStack", () => {
  it("solves the example", () => {
    const s = new MinStack();
    s.push(-2);
    s.push(0);
    s.push(-3);
    expect(s.getMin()).toBe(-3);
    s.pop();
    expect(s.top()).toBe(0);
    expect(s.getMin()).toBe(-2);
  });
  it("handles duplicate minimums", () => {
    const s = new MinStack();
    s.push(1);
    s.push(1);
    s.pop();
    expect(s.getMin()).toBe(1);
  });
  it("tracks the min as values go up and down", () => {
    const s = new MinStack();
    s.push(5);
    s.push(3);
    s.push(7);
    s.push(2);
    expect(s.getMin()).toBe(2);
    s.pop();
    expect(s.getMin()).toBe(3);
    s.pop();
    expect(s.getMin()).toBe(3);
    s.pop();
    expect(s.getMin()).toBe(5);
    expect(s.top()).toBe(5);
  });
  it("getMin is O(1) (fast with many items)", () => {
    const s = new MinStack();
    for (let i = 100_000; i > 0; i--) s.push(i);
    const start = performance.now();
    for (let i = 0; i < 100_000; i++) s.getMin();
    expect(performance.now() - start).toBeLessThan(100);
  });
});
