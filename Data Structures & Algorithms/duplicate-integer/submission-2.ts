class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        if(nums.length <= 1) return false;
        const numSet = new Set<number>();
        for(const n of nums) {
            if(numSet.has(n)) return true;
            numSet.add(n)
        }
        return false;
    }
}
