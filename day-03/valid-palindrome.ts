/**
 * Valid Palindrome
 * A phrase is a palindrome if, after lowercasing it and removing everything that
 * isn't a letter or digit, it reads the same forwards and backwards.
 *
 * Example: "A man, a plan, a canal: Panama" -> true   ("amanaplanacanalpanama")
 *          "race a car"                     -> false  ("raceacar")
 *
 * Time:  O(?)   Space: O(?)
 */
// export function isPalindrome(s: string): boolean {
//   const p = s.toLowerCase().replace(/[^a-z0-9]/g, "");
//   let left=0, right =p.length-1;
//   while(left<right){
//     if(p[left]===p[right]){
//       left++;
//       right--;
//     }
//     else{ return false}
//   }
//   return true;
// }

export function isPalindrome(s: string): boolean {
  const isAlnum = (ch: string) => /[a-z0-9]/i.test(ch); 
  let left=0, right =s.length-1;
  while(left<right){
    const l=s[left];
    const r=s[right];
    if(!isAlnum(l)){left++; continue;}
    if(!isAlnum(r)){right--; continue;}
    if(l.toLowerCase()!==r.toLowerCase()){
      return false;}
    left++;
    right--;
  }
  return true;
}
