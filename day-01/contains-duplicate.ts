/**
 * Contains Duplicate
 * Return true if any value appears at least twice in `nums`, false if every
 * element is distinct.
 *
 * Example: [1, 2, 3, 1] -> true      [1, 2, 3, 4] -> false
 *
 * Time:  O(?)   Space: O(?)
 */

const nums = [1, 2, 3, 1]
export function containsDuplicate(nums: number[]): boolean {
  nums.sort((a, b) => a - b);
  for(let i =0; i<nums.length; i++){
if(nums[i]==nums[i+1]){return true}
  }
  return false;
}
