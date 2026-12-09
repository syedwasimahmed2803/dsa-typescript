# Day 7 — Stacks, short session

Two problems, about 30 minutes. Late-night session, so no new theory: stack basics are in `day-06/NOTES.md`.

| # | File | Idea |
| --- | --- | --- |
| A | `valid-parentheses.ts` (re-solve cold) | Push openers; a closer must match the top; the stack must end empty |
| B | `remove-adjacent-duplicates.ts` | Each new letter either cancels the top of the stack (same letter) or goes on top |

```bash
npx vitest day-07
```

<details><summary>Hint for B (only after 10 minutes stuck)</summary>

Walk through the letters. If the stack's top equals the current letter, pop it (the pair cancels). Otherwise push the letter. At the end, the stack holds the answer: `stack.join("")`.

Trace "abbaca": a -> [a], b -> [a,b], b cancels -> [a], a cancels -> [], c -> [c], a -> [c,a]. Answer "ca".
</details>

**Why it's the same idea as brackets:** a letter only cares about the most recent letter still standing, just like a closing bracket only cares about the most recent unclosed opener.
