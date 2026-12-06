/**
 * Minimum Size Subarray Sum
 * Given an array of POSITIVE integers `nums` and a positive `target`, return the length
 * of the shortest contiguous subarray whose sum is >= target. Return 0 if none exists.
 *
 * Example: target = 7, nums = [2, 3, 1, 2, 4, 3] -> 2   ([4, 3])
 *          target = 4, nums = [1, 4, 4]          -> 1   ([4])
 *          target = 11, nums = [1, 1, 1, 1]      -> 0
 *
 * Time:  O(?)   Space: O(?)
 */
export function minSubArrayLen(target: number, nums: number[]): number {
  let sum=0, left=0, best = Infinity;
  for(let i=0;i<nums.length;i++){
       sum=sum+nums[i]!;
   while(sum>=target){
    best = Math.min(best, i-left+1)
    sum=sum-nums[left]!;
    left++;
   }

  }
  return best === Infinity ? 0 : best;   
}
