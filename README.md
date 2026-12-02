# DSA in TypeScript

Daily data structures & algorithms practice. Each day lives in its own folder with
problem stubs, tests, and notes. The rule: **make the tests pass yourself first**,
then compare approaches.

## Run

```bash
npm install
npm test                 # all days
npx vitest day-01        # watch one day's tests while you work
npm run typecheck
```

## Daily workflow

1. Read `day-XX/NOTES.md` (the concept + the problems).
2. For each problem: say the brute force out loud, then its time/space complexity.
3. Find the better approach, implement it, and run the tests until they're green.
4. Write the final complexity in a comment at the top of your solution.
5. Commit and push: `git add -A && git commit -m "Day XX: <topic>" && git push`

## Progress

| Day | Topic | Problems | Done |
| --- | --- | --- | --- |
| 01 | Arrays & hashing | Two Sum, Contains Duplicate, Valid Anagram, Group Anagrams | [ ] |
