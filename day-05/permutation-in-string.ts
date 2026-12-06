/**
 * Permutation in String
 * Return true if `s2` contains a rearrangement (permutation) of `s1` as a contiguous substring.
 * Both strings are lowercase English letters.
 *
 * Example: s1 = "ab", s2 = "eidbaooo" -> true   ("ba" is in s2)
 *          s1 = "ab", s2 = "eidboaoo" -> false
 *
 * (A permutation of s1 is an anagram of s1. You solved Valid Anagram on Day 1.)
 *
 * Time:  O(?)   Space: O(?)
 */
export function checkInclusion(s1: string, s2: string): boolean {
const target: string = s1.split("").sort().join("");
for(let i=0;i<=s2.length - s1.length;i++){
 const windowStr = s2.slice(i, i + s1.length);       // the k letters starting at i
    const sortedWindow = windowStr.split("").sort().join("");
if(sortedWindow === target)return true
}
return false;
}
