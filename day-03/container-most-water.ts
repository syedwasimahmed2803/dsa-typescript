/**
 * Container With Most Water  (stretch problem)
 * `height[i]` is the height of a vertical line at position i. Pick two lines that,
 * together with the x-axis, hold the most water. Return that amount.
 * Water held between lines i and j = min(height[i], height[j]) * (j - i).
 *
 * Example: [1, 8, 6, 2, 5, 4, 8, 3, 7] -> 49   (lines at index 1 and 8: min(8, 7) * 7)
 *
 * Time:  O(?)   Space: O(?)
 */
export function maxArea(height: number[]): number {
  let left =0, right = height.length-1;
  let max=0;
  while(left<right){
    const min = Math.min(height[left]!, height[right]!);
    const distance = right-left;
max = Math.max(max, min*distance); 
if (height[left]! < height[right]!) {
  left++;
} else {
  right--;
}
  }
  return max;

}
