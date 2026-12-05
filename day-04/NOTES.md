# Day 4 — Re-solve cold, then sliding window

## Part A — Re-solve from a blank file (20 min)

`two-sum.ts` and `container-most-water.ts` are blank again. Solve them **without looking** at day-01, day-03 or your notes. If you can write them cold, the pattern is yours. If you get stuck, note exactly where: that's the part to review.

After each one, say out loud in under a minute: the approach, why it's correct, and the time and space complexity.

## Part B — Sliding window

### The idea

A **window** is a stretch of the array or string between two indexes, `left` and `right`. Both move in the **same direction** (left to right), unlike Day 2's two pointers, which moved toward each other.

```
"a b c a b c b b"
 [L   R]            window = "abc"
```

- `right` moves forward one step at a time, **growing** the window.
- `left` moves forward only when the window breaks a rule, **shrinking** it until it's valid again.

Each index enters the window once and leaves once, so the whole scan is **O(n)**, even though there's a loop inside a loop.

### Why it beats brute force

Brute force checks every possible substring: O(n²) of them, and checking each can cost more. The window reuses work: when `right` moves one step, you only update for the one character that entered, instead of rechecking everything.

### The template

```typescript
let left = 0;
let best = 0;
// some state about what's inside the window, e.g. a Set or Map

for (let right = 0; right < s.length; right++) {
  // 1. add s[right] to the window state

  // 2. while the window breaks the rule:
  //      remove s[left] from the state, left++

  // 3. the window [left..right] is valid: update best
  best = Math.max(best, right - left + 1);
}
```

### Today's problems

| # | File | Brute force | Target | The window |
| --- | --- | --- | --- | --- |
| 1 | `best-time-stock.ts` | Every buy/sell pair: O(n²) | O(n), O(1) | Track the cheapest price seen so far (the left edge) as you walk right |
| 2 | `longest-substring.ts` | Every substring: O(n²) or worse | O(n) | Grow right; while the new character is already inside, shrink from the left |

Run only today's tests (from the repo root):

```bash
npx vitest day-04
```

### Hints (only after 15 minutes stuck)

<details><summary>Best Time to Buy and Sell Stock</summary>

Walk through the prices once. Keep `minPrice` = the cheapest price so far. On each day, the best you could do selling today is `price - minPrice`. Track the best of those. If today's price is lower than `minPrice`, it becomes the new `minPrice`.
</details>

<details><summary>Longest Substring Without Repeating Characters</summary>

Keep a `Set` of the characters currently in the window. For each `right`: while `s[right]` is already in the set, remove `s[left]` from the set and `left++`. Then add `s[right]`, and update `best` with the window size `right - left + 1`.

Trace `"abba"` by hand: when the second `b` arrives, which characters leave the window?
</details>

### Check yourself

- Why is the sliding window O(n) when there's a `while` inside the `for`?
- How is sliding window different from Day 2's two pointers?
- In Best Time to Buy and Sell Stock, why can't you just take `max(prices) - min(prices)`?
