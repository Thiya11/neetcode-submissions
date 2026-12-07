class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const unique = new Set<number>()
        for (const n of nums) {
            if (unique.has(n)) {
                return true
            }
            unique.add(n)
        }
        return false
    }
}
