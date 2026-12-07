/**
 * Valid Parentheses
 * `s` contains only the characters ( ) [ ] { }. Return true if every bracket is closed
 * by the same type of bracket, in the correct order.
 *
 * Example: "()[]{}" -> true     "([{}])" -> true
 *          "(]"     -> false    "([)]"   -> false   (closed in the wrong order)
 *
 * Time:  O(?)   Space: O(?)
 */
export function isValid(s: string): boolean {
    const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
for(let char of s){
  if(char in pairs){
  const top = stack.pop();
  if(top !== pairs[char])
    return false;
  }else{
    stack.push(char!);
  }
}
  return stack.length ===0;
}
