# Day 6 — Stacks

## Part A — Re-solve cold (15 min)

`min-subarray-sum.ts`: no peeking at day-05. Before you write it, say out loud:
- What's the window state? (One number.)
- Shortest valid window: shrink while ____, record the best ____ the shrink.
- Index or value? Which variables are positions and which are numbers?

## Part B — Stacks

### The idea: a pile of plates

You can only **add a plate on top** and **take the top plate off**. The last plate you put on is the first one you take off: **Last In, First Out (LIFO)**.

```
push(1)   push(2)   push(3)   pop() -> 3   pop() -> 2
                     [3]
           [2]       [2]       [2]
 [1]       [1]       [1]       [1]          [1]
```

In JavaScript, a plain array is a stack:

```typescript
const stack: number[] = [];
stack.push(1);                 // add on top          O(1)
stack.push(2);
stack.pop();                   // remove the top -> 2  O(1)
stack[stack.length - 1];       // look at the top without removing it -> 1
stack.at(-1);                  // same thing, shorter
stack.length === 0;            // is it empty?
```

`pop()` on an empty array returns `undefined`. Always think about the empty case.

### When to reach for a stack

When something you see **now** must match or cancel the **most recent unmatched** thing you saw earlier:

- Brackets: a `)` must close the **most recent** unclosed `(`.
- Undo: undo the **most recent** action.
- Your own code: the **call stack**. The function called last returns first. (Day 2's event loop: "the call stack is empty".)

### Today's problems

| # | File | Idea |
| --- | --- | --- |
| 1 | `valid-parentheses.ts` | Push opening brackets. On a closing bracket, the top of the stack must be its matching opener |
| 2 | `min-stack.ts` | Keep a second stack that remembers "the minimum so far" at every level |

Run only today's tests (from the repo root):

```bash
npx vitest day-06
```

### A tool for today: a lookup object

To match each closing bracket to its opener, a small object (or Map) is cleaner than a chain of `if`s:

```typescript
const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
pairs[")"];      // "("
")" in pairs;    // true: it's a closing bracket
"(" in pairs;    // false: it's an opening bracket
```

### Hints (only after 15 minutes stuck)

<details><summary>Valid Parentheses</summary>

Loop over the characters. If it's an opening bracket, push it. If it's a closing bracket: pop the top; if the stack was empty or the popped bracket isn't `pairs[ch]`, return false. At the end, the string is valid only if the stack is **empty** (otherwise something was never closed).

Trace `"([)]"`: what's on top of the stack when `)` arrives?
</details>

<details><summary>Min Stack</summary>

Finding the min by scanning the stack is O(n). Instead, keep two arrays: `values` and `mins`. On every push, also push onto `mins` the smaller of the new value and the current min (`mins.at(-1)`, or the value itself if `mins` is empty). On pop, pop **both**. Then `getMin()` is just the top of `mins`.

Why does this make the min "come back" after popping -3 in the example? Draw both arrays after each push.
</details>

### Check yourself

- Why is a stack the right tool for brackets, and not just counting how many `(` and `)` you've seen? (Try `"([)]"` with counting.)
- In Min Stack, why do you pop from `mins` every time, not only when the popped value was the minimum?
- What's the space cost of the extra `mins` array?
