/**
 * RE-SOLVE (cold): Longest Substring Without Repeating Characters — no peeking at day-04.
 * Return the length of the longest substring with no repeated characters.
 * Target: O(n).   Time: O(?)   Space: O(?)
 * abcabacca
 */
export function lengthOfLongestSubstring(s: string): number {
  let best =0, left=0;
  const window = new Set<string>();
  for(let i=0; i<s.length; i++){
    while(window.has(s[i])){
        window.delete(s[left]);
      left++; 
    }
    window.add(s[i]);
    best = Math.max(best, i-left+1);
  }
  return best;
}
