class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = new Map<string, string[]>() 
        const count = new Uint8Array(26)

       for (const s of strs) {
        count.fill(0)
        for (let i = 0; i < s.length; i++) {
            count[s.charCodeAt(i) - 97]++
        }

        const key = String.fromCharCode(...count)
        const group = groups.get(key)
        if (group) group.push(s)
        else groups.set(key, [s])
       }

       return Array.from(groups.values())
    }
}
