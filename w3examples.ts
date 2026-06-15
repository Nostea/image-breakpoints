class TreeNode {
	data: string;
	left: TreeNode | null;
	right: TreeNode | null;

	constructor(data: string) {
		this.data = data;
		this.left = null;
		this.right = null;
	}
}

const root = new TreeNode("R");
// ebene 1
const nodeA = new TreeNode("A");
const nodeB = new TreeNode("B");
// ebene 2
const nodeC = new TreeNode("C");
const nodeD = new TreeNode("D");
const nodeE = new TreeNode("E");
const nodeF = new TreeNode("F");
// ebene 3
const nodeG = new TreeNode("G");

root.left = nodeA;
root.right = nodeB;

nodeA.left = nodeC;
nodeA.right = nodeD;
nodeB.left = nodeE;
nodeB.right = nodeF;

nodeF.left = nodeG;
/*
       R
      / \
     A   B
    / \ / \
   C  D E  F
         /
        G
*/

// Test
console.log("root.right.left.data:", root.right?.left?.data);
console.log(root.left?.data);
console.log(root.right?.right?.left?.data);
