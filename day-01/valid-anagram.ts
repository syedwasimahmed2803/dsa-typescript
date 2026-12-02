/**
 * Valid Anagram
 * Return true if `t` is an anagram of `s` (same characters, same counts, any order).
 * Inputs are lowercase English letters.
 *
 * Example: s = "anagram", t = "nagaram" -> true      s = "rat", t = "car" -> false
 *
 * Time:  O(nlogn)   Space: O(?)
 * Follow-up: what changes if the input can contain any Unicode characters?
 */
// export function isAnagram(s: string, t: string): boolean {
//   if (s.length !== t.length) return false;  
//   const sortedT = [...t].sort().join(""); 
//   const sortedS = [...s].sort().join(""); 

//   return sortedS ===sortedT
// }

export function isAnagram(s: string, t: string): boolean {
if (s.length !== t.length) return false;   // quick exit

  const counts = new Map<string, number>();
  for(const ch of s){
    counts.set(ch, (counts.get(ch)??0)+1)
  }
  for(const ch of t){
    counts.set(ch, (counts.get(ch)??0)-1)
  }
  for(const value of counts.values()){
    if(value !==0)return false;
  }
  return true;

}