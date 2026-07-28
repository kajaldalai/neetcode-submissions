/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        if(!root || !p || !q) return
        if((p.val === root.val || q.val === root.val) || 
        (Math.min(p.val, q.val) < root.val && Math.max(q.val, p.val) > root.val)) return root;
        return this.lowestCommonAncestor(root.left, p, q) || 
                this.lowestCommonAncestor(root.right, p, q)
    }
}
