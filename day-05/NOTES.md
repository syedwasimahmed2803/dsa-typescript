# Day 5 — Sliding window, two more shapes

## Before you start: your bug checklist (from Day 4)

- [ ] Loop bounds: do I visit every element? (`< length` vs `< length - 1`)
- [ ] No manual `i++` inside a `for` loop
- [ ] Check before add when matching against things I've seen
- [ ] `!== undefined`, never `if (value)`, when the value could be 0 or `""`
- [ ] Return a tuple `[a, b]`, not `a, b`
- [ ] Tracking a best value? `best = Math.max(best, current)`, never `best = current`
- [ ] Two pointers: which one moves, and why? Say it before writing it
- [ ] Window length from `left` to `right` inclusive = `right - left + 1`

## Part A — Re-solve cold (15 min)

`longest-substring.ts`: no peeking at day-04. Say the 4 questions out loud as you write it: what's the window state, when does it break the rule, how do I shrink it, when do I record the best?

## Part B — Two window shapes

Yesterday's Longest Substring was a **grow-then-shrink** window. Today you'll see both main shapes.

### Shape 1: variable window, "shortest that satisfies" (`min-subarray-sum.ts`)

Grow `right` until the window **is** valid (sum ≥ target). Then shrink `left` **as long as it stays valid**, recording the length each time, because you want the **shortest**.

```typescript
let left = 0, sum = 0, best = Infinity;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right]!;                 // grow
  while (sum >= target) {              // valid? try to make it shorter
    best = Math.min(best, right - left + 1);
    sum -= nums[left]!;                // shrink
    left++;
  }
}
return best === Infinity ? 0 : best;
```

Compare with Longest Substring: there you shrank **while invalid** and recorded **after**. Here you shrink **while valid** and record **inside** the loop. Longest vs shortest flips where the recording happens.

| Asking for | Shrink while | Record the best |
| --- | --- | --- |
| Longest valid window | the window is **invalid** | after the `while` (window is valid again) |
| Shortest valid window | the window is **valid** | inside the `while` (before shrinking) |

### Shape 2: fixed-size window (`permutation-in-string.ts`)

The window is always exactly `s1.length` long. Slide it one step at a time: add the character entering on the right, remove the one leaving on the left. At each position, ask "is this window an anagram of `s1`?"

Use the counting idea from Day 1's Valid Anagram: compare letter counts. Since there are only 26 lowercase letters, a 26-slot array is simpler and faster than a Map:

```typescript
const count = new Array(26).fill(0);
const idx = (ch: string) => ch.charCodeAt(0) - 97;   // "a" -> 0, "b" -> 1, ... "z" -> 25
count[idx("c")]++;
```

## Hints (only after 15 minutes stuck)

<details><summary>Minimum Size Subarray Sum</summary>

The template above is the whole solution. Make sure you understand **why** it's a `while` and not an `if`: after removing one number, the window might still be ≥ target and even shorter.
</details>

<details><summary>Permutation in String</summary>

1. If `s1` is longer than `s2`, return false.
2. Build `need` = letter counts of `s1`, and `window` = letter counts of the first `s1.length` characters of `s2`.
3. If they're equal, return true.
4. Slide: for each next index `i` from `s1.length` to the end of `s2`, add `s2[i]` to `window` and remove `s2[i - s1.length]`. Check equality again.
5. Comparing two 26-slot arrays is 26 steps, a constant, so the total stays O(n).
</details>

## Check yourself

- Why must the numbers be **positive** for the Minimum Size Subarray Sum window to work? (What if a negative number entered the window?)
- In Permutation in String, why is the window a fixed size?
- Longest vs shortest: where does the `best = ...` line go in each, and why?
