import { isModuleExportName } from "typescript";

type TreeNode = {
	value: number;
	children: TreeNode[];
};

// Beispielbaum:
//        10        - ebene 0
//       /  \
//      3    7      - ebene 1
//     / \
//    1   4         - ebene 2   tiefe: 2

const tree: TreeNode = {
	value: 10,
	children: [
		{
			value: 3,
			children: [
				{ value: 1, children: [] },
				{ value: 4, children: [] },
			],
		},
		{ value: 7, children: [] },
	],
};

function sumTree(node: TreeNode): number {
	// dein Code hier
	let sum = node.value;
	if (node.children.length === 0) return node.value;

	for (const child of node.children) {
		sum += sumTree(child);
	}

	return sum;
}

function getDepth(node: TreeNode): number {
	// dein Code hier

	if (node.children.length === 0) {
		return 0;
	}
	let currentDepth: any = 0;
	for (const child of node.children) {
		getDepth(child);
	}

	return currentDepth++;
}

/*
function sumTree(node: TreeNode): number {
	// dein Code hier
	const childrenList: TreeNode[] = [];
    if(node.children ?? [].forEach((child: any) => childrenList.push(child)) == childrenList[])
	const sum = node.value + sumTree(node);
	
	return sum;
}
*/
//console.log(sumTree(tree));

console.log(getDepth(tree));
