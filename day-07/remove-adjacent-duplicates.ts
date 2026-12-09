/**
 * Remove All Adjacent Duplicates in a String
 * Repeatedly remove pairs of equal letters that sit next to each other, until no such pair is left.
 * Return the final string.
 *
 * Example: "abbaca" -> "ca"
 *   "abbaca" -> remove "bb" -> "aaca" -> remove "aa" -> "ca"
 *
 * Time:  O(?)   Space: O(?)
 */
export function removeDuplicates(s: string): string {
  const stack: string[] = [];
  for(let ch of s){
    const top = stack[stack.length - 1];
    if(top!== undefined){
      if(top === ch){
        stack.pop();
      }else{
        stack.push(ch);
      }
    }else{
      stack.push(ch);
    }
  }
  return stack.join("");
}
