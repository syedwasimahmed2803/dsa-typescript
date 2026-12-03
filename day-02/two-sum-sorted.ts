/**
 * Two Sum II — input array is SORTED
 * `numbers` is sorted in increasing order. Return the indices of the two numbers
 * that add up to `target`. Exactly one solution exists.
 * Use O(1) extra space this time: no Map allowed.
 *
 * Example: numbers = [2, 7, 11, 15], target = 9 -> [0, 1]
 *
 * (Remember your first Two Sum attempt on Day 1? This is where it belongs.)
 *
 * Time:  O(?)   Space: O(?)
 */
export function twoSumSorted(numbers: number[], target: number): [number, number] {
  let left =0, right = numbers.length-1;
  while(left<right){
    if(numbers[left]+numbers[right]===target){
      return [left, right];
    }
    else if(numbers[left]+numbers[right]<target){left++
  }else{right--}
}
  throw new Error("Not implemented yet");
}
