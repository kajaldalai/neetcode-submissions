class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if(s.length <= 1) return s.length
        const map = new Map()
        let i = 0, j = 0;
        let res = 0;
        while(j < s.length) {
            if(map.has(s[j])) {
                res = Math.max(res, j-i)
                let val = map.get(s[j])
                while(i <= val) {
                    delete map.get(s[i])
                    i++
                }
                map.set(s[j], j)
                j++
            } else {
                map.set(s[j], j)
                j++
            }
        }
        res = Math.max(res, j-i)
        return res;
    }
}
// dvdf
//  i  j
// v:1,d:2,f:3 res:2
