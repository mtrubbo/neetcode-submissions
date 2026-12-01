class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        for(let i=0;i<strs.length;i++){
            if(strs[i].length==0) 
                strs[i]='%1'
        }
        return strs.join('%2')
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if(str.length==0) return []
        let o = str.split('%2')
        for(let i=0;i<o.length;i++){
            o[i] = o[i].replace('%1', '')
        }
        return o
    }
}
