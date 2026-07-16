class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numsMap = new Map<number, number>();
        for(let j = 0; j < nums.length; j++) {
            numsMap.set(nums[j], j)
        }
        let num2: number;
        for(let i = 0; i < nums.length; i++) {
            num2 = target - nums[i];
            if(numsMap.has(num2) && numsMap.get(num2) !== i) {
                return [i, numsMap.get(num2)];
            }
        }
        return [];
    }
}
