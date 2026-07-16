class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        if(!nums.length || nums.length === 1) return false;
        const numsMap: Map<number, number> = new Map();
        for(const n of nums) {
            if(numsMap.has(n)) return true
            numsMap.set(n, 1)
        }
        return false;
    }
}
