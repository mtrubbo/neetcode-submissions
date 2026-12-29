class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let distances = new Map()
        for(let i=0; i<nums.length; i++){
            let d = target-nums[i]

            if(distances.has(nums[i]))
                return [distances.get(nums[i]),i]
            distances.set(d, i)

        }
        console.log(distances)
        return []
    }
}
