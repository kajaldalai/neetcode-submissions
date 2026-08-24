class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        let curr = []
        let res = []

        function dfs(i, total) {
            if(total === target) {
                res.push([...curr])
                return
            }
            if(i >= nums.length || total > target) {
                return
            }

            curr.push(nums[i])
            dfs(i, total + nums[i])

            curr.pop()
            dfs(i + 1, total)
        }

        dfs(0, 0)
        return res;
    }
}
