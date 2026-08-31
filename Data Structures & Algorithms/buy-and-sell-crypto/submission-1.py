class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        if len(prices) <= 1:
            return 0
        l, r, profit = 0, 1, 0
        while r < len(prices):
            if prices[l] >= prices[r]:
                l = r
                r += 1
                continue
            else:
                profit = max(profit, prices[r] - prices[l])
                r += 1
        return profit