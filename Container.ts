class Container {
	private name: string; // id
	private type: string;
	private children: Container[];

	private padding: number;
	private width: string; // "66.66%" oder "300px" möglich
	private max_width: number | null;
	//private breakpoint_overrides: number[] | null; //TODO

	constructor(
		id: string,
		type: string,
		width: string = "100%",
		max_width: number | null = null,
		padding: number = 0,
		children: Container[] = [],
	) {
		this.name = id;
		this.type = type;
		this.width = width;
		this.max_width = max_width;
		this.padding = padding;
		//this.breakpoint_overrides = breakpoint_overrides;
		this.children = children;
	}

	/*
	constructor(name: string, type: string, children: Container[] = []) {
		this.name = name; // id
		this.children = [];
		this.type = type;

		this.padding = 0;
		this.width = "100%";
		this.max_width = null;
		//this.breakpoint_overrides = null; // TODO
	}
    */

	applyContainerRules(parent: Container, currentWidth: number, breakpoint: number): void {}

	calculateWidth(parent: Container, currentWidth: number): number {
		// basisfall (exit recursion)
		if (parent.type == "image") {
			return Math.floor(currentWidth);
		}
		return currentWidth - parent.padding;
	}

	/*
    getChildren(parent : Container) : Container | null {
        for(const child of parent.children) {
            
        }
    */
}

export function buildTree(data: any): Container {
	//const children = (data.children ?? []).map((child: any) => buildTree(child));

	// .map vs .forEach = map returns a new array with the results of the function applied to each element, forEach returns nothing
	const children: Container[] = [];
	(data.children ?? []).forEach((child: any) => {
		children.push(buildTree(child));
	});
	console.log(children);
	return new Container(data.id, data.type, data.width ?? "100%", data.max_width ?? null, data.padding ?? 0, children);
}

// data.breakpoint_overrides ?? {},
