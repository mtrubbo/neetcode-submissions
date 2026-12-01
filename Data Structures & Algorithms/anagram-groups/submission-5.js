class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groups = {}

        for(let s of strs){
            let sorted = s.split('').sort().join('')
            let g = groups[sorted]
            if(g == undefined)
                groups[sorted] = []
            groups[sorted].push(s)
        }

        let result = []
        for(let k in groups){
            result.push(groups[k])
        }
        return result
    }
}
