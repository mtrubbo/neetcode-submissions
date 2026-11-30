class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let seenS = {}
        let seenT = {}
        if(s.length != t.length)
            return false
        
        for(let i=0;i<s.length;i++){
            if(seenS[s[i]]==undefined) seenS[s[i]]=0
            seenS[s[i]]++
            if(seenT[t[i]]==undefined) seenT[t[i]]=0
            seenT[t[i]]++
        }

        console.log(seenS)
        console.log(seenT)
        for(let c of s){
            if(seenS[c] != seenT[c])
                return false
        }
        return true
    }
}
