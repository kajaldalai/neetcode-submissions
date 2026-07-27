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
        this.inorder(root)
        let a = this.tree;
        this.tree = [];
        this.inorder(subRoot)
        console.log(a, this.tree)
        if(a.toString().includes(this.tree.toString())) return true
        return false
    }

    inorder(root) {
        if(!root) {
            this.tree.push("null")
            return
        }
        this.tree.push(root.val)
        this.inorder(root.left)
        this.inorder(root.right)
    }
}
