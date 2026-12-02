/**
 * Contains Duplicate
 * Return true if any value appears at least twice in `nums`, false if every
 * element is distinct.
 *
 * Example: [1, 2, 3, 1] -> true      [1, 2, 3, 4] -> false
 *
 * Time:  O(nlogn)   Space: O(1)
 */

// export function containsDuplicate(nums: number[]): boolean {
//   nums.sort((a, b) => a - b);
//   for(let i =0; i<nums.length-1; i++){
// if(nums[i]===nums[i+1]){return true}
//   }
//   return false;
// }

export function containsDuplicate(nums: number[]): boolean {
const arr = new Set<number>(nums);
if(arr.size === nums.length)return false; else return true

}

//I'd default to the Set for O(n) time. If memory were constrained and mutating the input was acceptable, I'd sort in place for O(1) extra space, at the cost of O(n log n) time.