class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let seen={}
        if(nums.length < 2) return []

        for(let i=0;i<nums.length;i++){
            let rem = target-nums[i]
            if(seen[rem] != undefined)
                return [seen[rem], i]
            seen[nums[i]] = i
        }
        return []
    }
}
