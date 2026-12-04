class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if(nums.length == 0) return 0
        if(nums.length == 1) return 1

        nums = nums.sort((a,b) => a-b)
        // console.log(nums)
        let count = 1
        let largest = 0
        for(let i=1; i<nums.length; i++){
            // console.log(nums[i])
            if(nums[i] == nums[i-1]) continue
            if(nums[i] == nums[i-1]+1){
                count++
                largest = largest > count ? largest : count
                continue
            }
            count = 1
        }
        largest = largest > count ? largest : count

        return largest
    }
}
