class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let distances = new Map()
        for(let i=0; i<nums.length; i++){
            if(distances.has(nums[i]))
                return [distances.get(nums[i]),i]
            distances.set(target-nums[i], i)

        }
        return []
    }
}
