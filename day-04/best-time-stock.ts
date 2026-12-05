/**
 * Best Time to Buy and Sell Stock
 * `prices[i]` is a stock's price on day i. Buy on one day and sell on a LATER day.
 * Return the maximum profit, or 0 if no profit is possible.
 *
 * Example: [7, 1, 5, 3, 6, 4] -> 5   (buy at 1 on day 1, sell at 6 on day 4)
 *          [7, 6, 4, 3, 1]    -> 0   (prices only fall)
 * [9, 2, 4, 1]
 *
 * Time:  O(?)   Space: O(?)
 */
// export function maxProfit(prices: number[]): number {
// let best = 0;
// for (let i = 0; i < prices.length; i++) {
//   for (let j = i + 1; j < prices.length; j++) {
//     best = Math.max(best, prices[j]! - prices[i]!);
//   }
// }
// return best;
// }


export function maxProfit(prices: number[]): number {
let best =0;
let currentMin = Infinity;
for(let i=0;i< prices.length; i++){
if(prices[i]<currentMin){
  currentMin = prices[i];
}else{
  best = Math.max(prices[i]- currentMin, best);
}
}
return best;

}