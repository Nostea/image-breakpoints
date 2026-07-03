import { buildTree } from "./Container";
import tree from "./tree.json";
import test1 from "./test1.json";
import test2 from "./test2.json";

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

function calcBreakpoints(json: any) {
	const domTree = buildTree(json);
	const isRetinaDisplay = true;

	for (const breakpoint of breakpoints) {
		const result = domTree.calculateWidth(domTree, breakpoint.viewport, breakpoint.key);
		if (isRetinaDisplay === true) {
			const retinaResult = domTree.supportRetina(result);
			console.log(breakpoint.key, "normal:", Object.fromEntries(result));
			console.log(breakpoint.key, "retina:", Object.fromEntries(retinaResult));
		} else {
			console.log(breakpoint.key, Object.fromEntries(result));
		}
	}
}

calcBreakpoints(tree);
/*
console.log("------------");
calcBreakpoints(test1);
console.log("------------");
calcBreakpoints(test2);
*/
