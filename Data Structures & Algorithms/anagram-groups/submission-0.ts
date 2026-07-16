class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let strMap = new Map()
        for(const str of strs) {
            let charArr = new Array(26).fill(0)
            for(const c of str) {
                charArr[c.charCodeAt(0) - 97]++
            }
            const charArrStr = charArr.toString();
            if(strMap.has(charArrStr)) {
                strMap.set(charArrStr, [...strMap.get(charArrStr), str])
            } else {
                strMap.set(charArrStr, [str])
            }
        }
        return [...strMap.values()]
    }
}
