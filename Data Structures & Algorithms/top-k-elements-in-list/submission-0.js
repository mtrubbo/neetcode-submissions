class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const countMap = {}
        let result=[]
        for(let n of nums){
            if(countMap[n]==undefined)
                countMap[n]=0
            countMap[n]++
        }
        while(result.length < k){
            let max=0, maxI=0
            for(let i in countMap)
                if(countMap[i]>max){
                    max=countMap[i]
                    maxI=Number(i)
                }
            delete countMap[maxI]
            result.push(maxI)
        }
        return result
    }
}
