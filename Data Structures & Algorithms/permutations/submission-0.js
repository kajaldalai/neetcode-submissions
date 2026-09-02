class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const res = []
        const used = []
        const curr = []
        function backtrack() {
            if(curr.length === nums.length) {
                res.push([...curr])
                return;
            }
            for(let i = 0; i < nums.length; i++) {
                if(used[i]) continue;

                curr.push(nums[i])
                used[i] = true
                backtrack()

                curr.pop()
                used[i] = false
            }
        }
        backtrack()
        return res;
    }
}

