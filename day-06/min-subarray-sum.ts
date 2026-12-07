/**
 * RE-SOLVE (cold): Minimum Size Subarray Sum — no peeking at day-05.
 * Positive `nums`; return the length of the shortest contiguous subarray with sum >= target, or 0.
 * Target: O(n).   Time: O(?)   Space: O(?)
 */
export function minSubArrayLen(target: number, nums: number[]): number {
  let best=Infinity, left=0, sum=0;
  for(let i=0;i<nums.length;i++){
    sum+=nums[i]!;
    while(sum>=target){
      best = Math.min(best, i-left+1);
      sum= sum-nums[left]!;
      left ++;
    }
  }
  return best === Infinity ? 0 : best;
}
