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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    tree = [];
    isSubtree(root, subRoot) {
        this.preorder(root)
        let a = this.tree;
        this.tree = [];
        this.preorder(subRoot)
        if(a.toString().includes(this.tree.toString())) return true
        return false
    }

    preorder(root) {
        if(!root) {
            this.tree.push("null")
            return
        }
        this.tree.push(root.val)
        this.preorder(root.left)
        this.preorder(root.right)
    }
}
