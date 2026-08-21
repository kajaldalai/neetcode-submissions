class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    
    letterCombinations(digits) {
        if(digits.length === 0) return []
        const map = {
            2: 'abc',
            3: 'def',
            4: 'ghi',
            5: 'jkl',
            6: 'mno',
            7: 'pqrs',
            8: 'tuv',
            9: 'wxyz'
        }

        const result = []
        const backtrack = (i, currStr) => {
            if(digits.length === currStr.length) {
                result.push(currStr);
                return
            }

            for(const ch of map[digits[i]]) {
                backtrack(i + 1, currStr + ch)
            }
        }

        backtrack(0, '')
        return result;
    }
}
