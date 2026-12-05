/**
 * RE-SOLVE (cold): Container With Most Water — no peeking at day-03.
 * Water between lines i and j = min(height[i], height[j]) * (j - i). Return the max.
 * Target: O(n) time, O(1) space.   Time: O(?)   Space: O(?)
 * [7, 6, 2, 3, 1, 8] -> 35
 */
export function maxArea(height: number[]): number {
let left = 0, right =height.length-1;
let max=0;
while(left<right){
  const min = Math.min(height[left]!, height[right]!);
  const diff =right - left;
  max = Math.max(max,min * diff);
 if (height[left]! < height[right]!) left++;
else right--;
}
 return max;
}
