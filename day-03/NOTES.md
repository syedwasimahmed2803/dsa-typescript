# Day 3 — Two pointers, continued

The two-pointer idea, template and hints are in `day-02/NOTES.md`. This page only adds what came up today.

## Valid Palindrome: two versions

| Version | How | Time | Extra space |
| --- | --- | --- | --- |
| 1. Clean first | `s.toLowerCase().replace(/[^a-z0-9]/g, "")`, then compare from both ends | O(n) | O(n): builds a new string |
| 2. Skip while looping | Pointers walk the original string; a pointer on junk steps past it with `continue` | O(n) | O(1): just two indexes |

Mistakes made today, so they stick:

- `trim()` only removes whitespace at the **start and end** of a string, not in the middle.
- In version 2, a "skip" round still counts as a round of the loop. When tracing `"race a car"`, round 4 skips a space and the mismatch (`e` vs `a`) comes in round 5.
- `continue` skips the rest of the current loop round and goes back to the `while (left < right)` check.

## Regex cheat sheet for today

| Pattern | Meaning |
| --- | --- |
| `/[a-z0-9]/i` | one letter or digit, any case (`i` = ignore case) |
| `/[^a-z0-9]/g` | any character that is **not** a letter or digit (`^` inside `[]` = not), everywhere (`g` = global) |
| `regex.test(str)` | true if the pattern matches somewhere in `str` |
| `str.replace(regex, "")` | delete every match |

## Still to do

- Container With Most Water (`container-most-water.ts`). Hint in `day-02/NOTES.md`, section 6.
