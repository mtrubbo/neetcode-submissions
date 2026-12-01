class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        // let map = new Map()
        //let result = []
        // let alreadyGrouped = new Set()

        const groups = new Map();

        for (const s of strs) {
            const key = s.split('').sort().join('');
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(s);
        }

        return [...groups.values()];

        //for (let s of strs){
            // if(alreadyGrouped[strs[i]]) continue
            // let anagrams = [strs[i]]
            // for (let j=i+1; j<strs.length; j++){
            //     if(alreadyGrouped[strs[j]]) continue
            //     if(strs[i].length != strs[j].length) continue
            //     for(let k=0; k<strs[i].length; k++){
            //         map.set(strs[i][k], (map.get(strs[i][k]) ?? 0) + 1)
            //         map.set(strs[j][k], (map.get(strs[j][k]) ?? 0) - 1)
            //     }
            //     if(map.values().every(v => v===0)){
            //         anagrams.push(strs[j])
            //     }
            //     map = new Map()
            // }
            // anagrams.forEach(s => alreadyGrouped[s] = true)
            // result.push(anagrams)
        //}

        //return result
    }
}
