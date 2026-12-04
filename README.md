# DSA in TypeScript

Daily data structures & algorithms practice. Each day lives in its own folder with
problem stubs, tests, and notes. The rule: **make the tests pass yourself first**,
then compare approaches.

## Run

Always run commands from the repo root (`dsa-typescript/`), not from inside a day folder.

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

Each folder is the day the problems were actually solved. Topic notes live in the day the topic started.

| Day | Date | Topic | Problems | Notes | Done |
| --- | --- | --- | --- | --- | --- |
| 01 | Dec 2 | Arrays & hashing | Contains Duplicate, Two Sum, Valid Anagram | `day-01/NOTES.md` | [x] |
| 02 | Dec 3 | Hashing, then two pointers | Group Anagrams, Two Sum II (sorted) | `day-02/NOTES.md` (two pointers) | [x] |
| 03 | Dec 4 | Two pointers | Valid Palindrome (2 versions), Container With Most Water | `day-03/NOTES.md` | [ ] |
