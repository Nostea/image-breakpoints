import { buildTree } from "./Container";
import tree from "./tree.json";

const breakpoints = [
	{ key: "mobile", viewport: 390 },
	{ key: "tablet", viewport: 768 },
	{ key: "desktop", viewport: 1440 },
];

//const jsonData = JSON.stringify(tree);
//const parsedData = JSON.parse(jsonData);

//buildTree(tree);
console.log(8 % 4);

function applyContainer() {
	const type: string = "container";
	const id: string = "page";
	const padding: number = 20;
	const hasChildren: boolean = true;
	const width: number = 1.0; // 100%
	const maxWidth: number = 1280;
	const hasBreakpointOverride: boolean = true;

	if (hasBreakpointOverride) {
		for (const device of breakpoints) {
			switch (device.key) {
				case "desktop":
					console.log("Desktop");
					break;
				case "tablet":
					console.log("Tablet");
					break;
				case "mobile":
					console.log("Mobile");
					break;
				default:
					break;
			}
		}
	}
}
