import { buildTree } from "./Container";
import tree from "./tree.json";

//const jsonData = JSON.stringify(tree);
//const parsedData = JSON.parse(jsonData);

type Breakpoint = {
	key: "mobile" | "tablet" | "desktop";
	viewport: number;
};

const breakpoints: Breakpoint[] = [
	{ key: "mobile", viewport: 390 },
	{ key: "tablet", viewport: 768 },
	{ key: "desktop", viewport: 1440 },
];

const domTree = buildTree(tree);

for (const breakpoint of breakpoints) {
	const result = domTree.calculateWidth(domTree, breakpoint.viewport, breakpoint.key);
	console.log(breakpoint.key, result);
}
