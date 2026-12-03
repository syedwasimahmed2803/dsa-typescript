# Day 2 — Two pointers

## 1. The idea in one picture

Put one finger at the **start** of the array and one at the **end**. Look at both, decide which finger to move inward, and repeat until they meet.

```
[ 2,  3,  4,  7, 11, 15 ]
  ^                   ^
 left               right
```

Each step moves one finger closer, so the fingers meet after at most n steps: **O(n) time, O(1) extra space** (just two index variables, no Map or Set).

Compare with Day 1: a hash map gave you O(n) time but O(n) space. Two pointers gets O(n) time **without** the extra memory, but it only works when the data has some order you can use.

## 2. When to reach for two pointers

- The array is **sorted** (or you're allowed to sort it), and you're looking for a pair.
- You're comparing a sequence **with its own reverse** (palindromes).
- You're choosing a **left and right boundary** (containers, windows).

## 3. The template

```typescript
let left = 0;
let right = arr.length - 1;

while (left < right) {
  // look at arr[left] and arr[right]
  // decide: found the answer? move left? move right?
  if (/* condition */) {
    left++;
  } else {
    right--;
  }
}
```

The whole skill is the decision in the middle: **which pointer to move, and why moving it can't skip the answer.**

## 4. Today's problems (in order)

| # | File | Brute force | Target | The decision |
| --- | --- | --- | --- | --- |
| 1 | `valid-palindrome.ts` | Clean the string, reverse it, compare: O(n) time, O(n) space | O(n) time, O(1) space | Skip non-letters; if the two characters differ, it's not a palindrome |
| 2 | `two-sum-sorted.ts` | Check every pair: O(n²) | O(n) time, O(1) space | Sum too big: move `right` left. Too small: move `left` right |
| 3 | `container-most-water.ts` (stretch) | Every pair: O(n²) | O(n) | Move the pointer at the **shorter** line. Why? |

Run only today's tests:

```bash
npx vitest day-02
```

## 5. Useful JS for today

```typescript
s.toLowerCase();               // "AbC" -> "abc"
/[a-z0-9]/i.test(ch);         // true if ch is a letter or digit (i = ignore case)
Math.min(a, b);  Math.max(a, b);
```

## 6. Hints (only open after 15 minutes stuck)

<details><summary>Valid Palindrome</summary>

Easy version first: build a cleaned string with only lowercase letters and digits, then compare it with its reverse (`[...clean].reverse().join("")`). That's O(n) space.

Two-pointer version: `left` at 0, `right` at the end. Inside the loop, if `s[left]` isn't a letter or digit, `left++` and `continue`. Same for `right`. Otherwise compare the two characters lowercased: if they differ, return false; if they match, move both inward.
</details>

<details><summary>Two Sum II (sorted)</summary>

Compute `sum = numbers[left] + numbers[right]`. If it equals the target, you're done. If it's too big, the only way to make it smaller is to use a smaller number, which is to the left of `right`. If it's too small, you need a bigger number, which is to the right of `left`.
</details>

<details><summary>Container With Most Water</summary>

Start with the widest container (both ends). The water level is limited by the shorter line. Moving the taller line inward can only make the container narrower without raising the limit, so it can never help. The only move that might help is moving the shorter line. Track the best area as you go.
</details>

## 7. Check yourself

- Why does Two Sum II need the array to be sorted, and why couldn't you use this on Day 1's Two Sum?
- In Two Sum II, when the sum is too big, why is it safe to throw away `numbers[right]` forever?
- What's the space complexity of your palindrome solution, and could you make it O(1)?
