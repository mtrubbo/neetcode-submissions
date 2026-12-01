class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let o = ''
        let i=0
        for(let s of strs){
            if(s.length==0) o+='%1'
            else o+=s
            if(i<strs.length-1) o+='%2'
            i++
        }
        console.log('encoded',o)
        return o
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if(str.length==0) return []
        console.log('to decode:', str)
        let o = str.split('%2')
        for(let i=0;i<o.length;i++){
            o[i] = o[i].replace('%1', '')
        }
        return o
    }
}
