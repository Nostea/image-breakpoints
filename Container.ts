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

	applyContainerRules(node: Container): void {
		// +  breakpoint: number
		// gibt den angewandten wert nach der custom breakpoint berechnung zurück
		// löst nur auf welche Regel hier gilt (mobile, tablet, desktop)
	}

	// ! REKURSION
	calculateWidth(node: Container, currentWidth: number): any {
		// basisfall (exit recursion)
		if (node.type == "image") {
			return Math.floor(currentWidth);
		}

		// node.type = "container" logik
		let ownWidth = 0.0;
		if (node.width.includes("%")) {
			// 66.66%
			const value: number = parseFloat(node.width);
			ownWidth = value / 100.0; // 0.6666  , wert zwischen 0.0 - 1.0
		}

		if (node.width.includes("px")) {
			// 300px
			ownWidth = parseFloat(node.width); // 300
		}

		// wenn die node max_width gesetzt hat, stattdessen max_width verwenden
		if (node.max_width !== null) {
			ownWidth = Math.min(ownWidth, node.max_width);
		}

		let newContainerWidth = ownWidth - node.padding * 2;

		for (const child of node.children) {
			// newContainerWidth wird rekursiv nach unten weitergegeben. Das heißt jeder Contaienr hat immer den Child container und neue Width number mitgeliefert
			const newContainer = this.calculateWidth(child, newContainerWidth);
			return newContainer;
		}
	}

	getChildren(): Container[] {
		return this.children;
	}

	addChild(child: Container): void {
		this.children.push(child);
	}
}

export function buildTree(data: any): Container {
	const children: Container[] = [];
	(data.children ?? []).forEach((child: any) => {
		children.push(buildTree(child));
	});
	console.log(children);
	return new Container(data.id, data.type, data.width ?? "100%", data.max_width ?? null, data.padding ?? 0, children);
}

// data.breakpoint_overrides ?? {},
