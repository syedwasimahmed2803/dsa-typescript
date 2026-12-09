/**
 * RE-SOLVE (cold): Valid Parentheses — no peeking at day-06.
 * `s` contains only ( ) [ ] { }. Return true if every bracket is closed by the same type, in the right order.
 * Time: O(?)   Space: O(?)
 */
export function isValid(s: string): boolean {
 const paran : Record<string, string> = {
  ")": "(","]": "[","}":"{"};
const stack : string[] = [];
for(let ch of s){
if(ch in paran){
  const top = stack.pop();
  if(top !== paran[ch])
    return false;
}
else{
    stack.push(ch);
  }
}
return stack.length === 0;
}
