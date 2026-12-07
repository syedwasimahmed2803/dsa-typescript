/**
 * Min Stack
 * Build a stack that supports push, pop, top and getMin, ALL in O(1) time.
 *
 *   const s = new MinStack();
 *   s.push(-2); s.push(0); s.push(-3);
 *   s.getMin();  // -3
 *   s.pop();
 *   s.top();     // 0
 *   s.getMin();  // -2   <- the min must "come back" after -3 is popped
 *
 * You can assume pop, top and getMin are never called on an empty stack.
 */
export class MinStack {
     private values: number[] = [];
      private mins: number[] = [];

  push(val: number): void {
    this.values.push(val);
    const currentMin = this.mins.length === 0 ? val : this.mins.at(-1)!;
  this.mins.push(Math.min(val, currentMin))
  }

  pop(): void {
   this.values.pop();
   this.mins.pop();
  }

  top(): number {
    return this.values.at(-1);
  }

  getMin(): number {
    return this.mins.at(-1);
  }
}
