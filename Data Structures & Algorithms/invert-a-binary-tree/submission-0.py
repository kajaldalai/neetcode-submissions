# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

from collections import deque
class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        if not root:
            return root
        tmp = deque()
        tmp.append(root)
        res = []
        while len(tmp):
            node = tmp.popleft()
            res.append(node.val)
            if node.right:
                tmp.append(node.right)
            if node.left:
                tmp.append(node.left)
            tmpNode = node.left
            node.left = node.right
            node.right = tmpNode
        return root