# Day 1 — Big-O and arrays & hashing

## 1. Big-O in 5 minutes

Big-O describes how runtime or memory **grows** as the input size `n` grows. Constants and smaller terms are dropped.

| Complexity | Name | n = 1,000,000 means roughly | Typical example |
| --- | --- | --- | --- |
| O(1) | constant | 1 step | `map.get(key)`, `arr[i]` |
| O(log n) | logarithmic | ~20 steps | binary search |
| O(n) | linear | 1M steps | one loop over the array |
| O(n log n) | linearithmic | ~20M steps | sorting |
| O(n²) | quadratic | 1T steps (too slow) | loop inside a loop |

Rule of thumb for interviews: a computer does about 10⁸ simple operations per second. If `n` is up to 10⁵, O(n²) is too slow and you need O(n log n) or better.

**Space** works the same way. Creating a `Map` with up to `n` entries is O(n) extra space.

## 2. Today's pattern: trade space for time with a hash map

Many brute-force solutions compare every pair, which is O(n²). The fix is usually: *"Have I already seen something useful?"* Store what you've seen in a `Map` or `Set`, so each lookup is O(1) and the whole thing becomes O(n).

The JS/TS tools:

```ts
const seen = new Set<number>();       // membership: has / add
seen.add(5); seen.has(5);              // O(1) average

const indexOf = new Map<number, number>(); // value -> something
indexOf.set(7, 1); indexOf.get(7);           // O(1) average

const counts = new Map<string, number>();
counts.set(ch, (counts.get(ch) ?? 0) + 1);   // counting pattern
```

Prefer `Map` and `Set` over plain objects for these. They accept any key type, have no prototype keys to trip over, and give you `.size` directly.

## 3. How to attack every problem (use this every day)

1. **Restate** the problem and the input and output in your own words.
2. **Examples and edge cases:** empty input, one element, duplicates, negatives.
3. **Brute force:** describe it and state its complexity. Don't code it yet.
4. **Optimise:** ask what work is repeated, and whether a Map, Set, sorting or two pointers would remove it.
5. **Code it**, then **run the tests.**
6. **State the final time and space complexity** in the comment at the top of the file.

## 4. Today's problems (in order)

| # | File | Brute force | Target |
| --- | --- | --- | --- |
| 1 | `contains-duplicate.ts` | O(n²) | O(n) |
| 2 | `valid-anagram.ts` | sort both: O(n log n) | O(n) |
| 3 | `two-sum.ts` | O(n²) | O(n). The test checks speed on 200,000 numbers. |
| 4 | `group-anagrams.ts` (stretch) | — | O(n · k log k) or O(n · k) |

Run only today's tests while you work:

```bash
npx vitest day-01
```

## 5. Hints (only open after 15 minutes stuck)

<details><summary>Contains Duplicate</summary>

Walk the array once. Before adding a number to a `Set`, check whether it's already there.
</details>

<details><summary>Valid Anagram</summary>

If the lengths differ, return false straight away. Count each character of `s` up in a `Map`, count each character of `t` down, and check that every count ends at 0.
</details>

<details><summary>Two Sum</summary>

For each `nums[i]`, the number you need is `target - nums[i]`. Store `value -> index` for everything you've already passed. Check for the needed number **before** storing the current one. Why does the order matter? Think about `[3, 3]`.
</details>

<details><summary>Group Anagrams</summary>

Anagrams share a "signature". Sorting the letters (`[...s].sort().join("")`) gives one. Use that signature as a `Map` key whose value is the list of words. For O(n·k), build the key from a 26-letter count array instead of sorting.
</details>

## 6. Before you commit, answer these in your head

- Why is `map.get()` O(1) *on average*, and when can it be worse?
- In Two Sum, what extra memory did you use, and could you avoid it if the array were sorted?
- What happens to Valid Anagram if the strings contain emoji? (Hint: `"😀".length`)
