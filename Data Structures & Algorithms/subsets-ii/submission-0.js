class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        const res = []
        const curr = []
        nums.sort();
        function backtrack(i) {
            if(i === nums.length) {
                res.push([...curr]);
                return;
            }

            curr.push(nums[i])
            backtrack(i + 1)

            curr.pop()
            while(i + 1 <= nums.length && nums[i] === nums[i+1]) {
                i++
            }
            backtrack(i + 1)
        }

        backtrack(0)
        return res;
    }
}
