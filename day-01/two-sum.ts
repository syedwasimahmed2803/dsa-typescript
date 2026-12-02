/**
 * Two Sum
 * Given an array of integers `nums` and a `target`, return the indices of the two
 * numbers that add up to `target`. Exactly one solution exists; you may not use the
 * same element twice. Return the indices in increasing order.
 *
 * Example: nums = [2, 7, 11, 15], target = 9  ->  [0, 1]
 *
 * Time:  O(?)   Space: O(?)   <- fill these in when you're done
 */
// export function twoSum(nums: number[], target: number): [number, number] {
//   let right = nums.length-1;
//   let left = 0;
//  while(right> left){
//   if(nums[left]+nums[right]===target)return left, right;
//   else if(nums[left]+nums[right]>target) right--;
//   else left ++;
//  }
// }
// Two pointer only works on sorted array, sorting it here will change position/indices

export function twoSum(nums: number[], target: number): [number, number] {
const indexOf = new Map<number, number>();
for(let i=0;i<nums.length;i++){
  const needed =target - nums[i]!;
    const j = indexOf.get(needed);
  if(j!== undefined){return [j, i]}
  indexOf.set(nums[i]!, i)
}
 throw new Error("No solution");
 }