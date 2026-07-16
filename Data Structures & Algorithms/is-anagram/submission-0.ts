class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length) return false;
        const sMap = new Map<string, number>();
        const tMap = new Map<string, number>();
        for(const c of s) {
            if(sMap.has(c)) sMap.set(c, sMap.get(c)+1)
            else sMap.set(c, 1)
        }
        for(const c of t) {
            if(tMap.has(c)) tMap.set(c, tMap.get(c)+1)
            else tMap.set(c, 1)
        }
        for(const [key, val] of sMap) {
            if(sMap.get(key) !== tMap.get(key)) return false
        }
        return true;
    }
}
