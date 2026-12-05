/**
 * RE-SOLVE (cold): Two Sum — no peeking at day-01.
 * Return indices of the two numbers that add up to `target` (unsorted input).
 * Target: O(n) time.   Time: O(?)   Space: O(?)
 *[7, 8, 6, 2] -> 9
 */
export function twoSum(nums: number[], target: number): [number, number] {
  const map = new Map<number, number>();
  for(let i=0;i<nums.length;i++){
   const unknownNum = map.get(target-nums[i]!)
    map.set(nums[i]!, i);
   if(unknownNum!== undefined){
    return [unknownNum, i]
   }
  }
  throw new Error("No solution");
}
