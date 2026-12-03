/**
 * Group Anagrams  (stretch problem — do this after the other three)
 * Group the strings that are anagrams of each other. Return the groups in any order;
 * strings inside a group can be in any order too.
 *
 * Example: ["eat","tea","tan","ate","nat","bat"]
 *       -> [["eat","tea","ate"], ["tan","nat"], ["bat"]]
 *
 * Time:  O(?)   Space: O(?)
 */
export function groupAnagrams(strs: string[]): string[][] {
const group = new Map<string, string[]>();
  for(const word of strs){
    const sorted: string = word.split("").sort().join("");
    const list = group.get(sorted);
    if(list){
      list.push(word)
    }else{
group.set(sorted, [word])
    }
  }
  return [...group.values()]
}
