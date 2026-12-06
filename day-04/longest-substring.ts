/**
 * Longest Substring Without Repeating Characters
 * Return the length of the longest substring (a contiguous run of characters)
 * in which no character appears twice.
 *
 * Example: "abcabcbb" -> 3   ("abc")
 *          "bbbbb"    -> 1   ("b")
 *          "pwwkew"   -> 3   ("wke"; note "pwke" is not contiguous)
 *
 * Time:  O(?)   Space: O(?)
 */
export function lengthOfLongestSubstring(s: string): number {
  let left = 0, best =0;
  const set = new Set();
  for(let i = 0; i<=s.length-1;i++){
while(set.has(s[i])){
  set.delete(s[left]);
  left++;
}
set.add(s[i]);
best = Math.max(best, i-left+1)
  }
  return best;
}
