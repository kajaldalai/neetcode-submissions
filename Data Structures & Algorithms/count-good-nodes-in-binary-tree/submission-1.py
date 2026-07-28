# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    result = 0
    def goodNodes(self, root: TreeNode) -> int:
        if root is None:
            return 0
        val = root.val
        self.getGoodNodes(root, val)
        return self.result

    def getGoodNodes(self, root, val):
        if root is None:
            return
        if root.val >= val:
            self.result += 1
            val = root.val
        self.getGoodNodes(root.left, val)
        self.getGoodNodes(root.right, val)
