class Container {
	private name: string; // id
	private type: string;
	private children: Container[];

	private padding: number;
	private width: string; // "66.66%" oder "300px" möglich
	private max_width: number | null;
	private breakpoint_overrides: any | null; //TODO
	private gap: number | null;

	constructor(
		id: string,
		type: string,
		width: string = "100%",
		max_width: number | null = null,
		padding: number = 0,
		children: Container[] = [],
		breakpoint_overrides: any | null,
		gap: number | null,
	) {
		this.name = id;
		this.type = type;
		this.width = width;
		this.max_width = max_width;
		this.padding = padding;
		this.children = children;
		this.breakpoint_overrides = breakpoint_overrides;
		this.gap = gap;
	}

	applyContainerRules(node: Container, currentWidth: number, breakpoint: string): number {
		// gebe die Eigenschaften des Containers zrrück (width,max_width, padding)
		// gibt den angewandten wert nach der custom breakpoint berechnung zurück
		// rekursive Funktion ruft applyContainerRUles auf, bevor rekursiv. Funktion berechnet
		let effectiveWidth = node.width;
		let effectiveMaxWidth = node.max_width;
		let effectivePadding = node.padding;

		if (node.breakpoint_overrides !== null) {
			const override = node.breakpoint_overrides[breakpoint];
			if (override) {
				if (override.width !== undefined) {
					effectiveWidth = override.width;
				}
				if (override.max_width !== undefined) {
					effectiveMaxWidth = override.max_width;
				}
				if (override.padding !== undefined) {
					effectivePadding = override.padding;
				}
			}
		}
		let ownWidth = this.parseWidthWithString(effectiveWidth, currentWidth, effectiveMaxWidth);
		let innerWidth = ownWidth - effectivePadding * 2;
		//innerWidth = this.findResponsiveImgSize(innerWidth);  // TODO: B1 nur einkommentiert für respinsiveImgSize aus liste
		return innerWidth;
	}

	includeGap(innerWidth: number, gap: number, childrenAmount: number) {
		return innerWidth - (childrenAmount - 1) * gap;
	}

	findResponsiveImgSize(innerWidth: number): number {
		const generatedWidthList: number[] = [320, 480, 768, 1024, 1280, 1536];

		for (const size of generatedWidthList) {
			if (innerWidth <= size) {
				return size;
			}
		}

		return innerWidth;
	}

	parseWidth(node: Container, currentWidth: number): number {
		let ownWidth: number = 0.0;
		if (node.width.includes("%")) {
			// 66.66%
			const value: number = parseFloat(node.width);
			ownWidth = currentWidth * (value / 100.0); // 0.6666  , wert zwischen 0.0 - 1.0
			return ownWidth;
		}

		if (node.width.includes("px")) {
			// 300px
			ownWidth = parseFloat(node.width); // 300
			return ownWidth;
		}

		// wenn die node max_width gesetzt hat, stattdessen max_width verwenden
		if (node.max_width !== null) {
			ownWidth = Math.min(ownWidth, node.max_width);
			return ownWidth;
		}
		return ownWidth;
	}

	parseWidthWithString(widthString: string, currentWidth: number, maxWidth: number | null): number {
		let ownWidth: number = 0.0;
		// die breite wird je nach bedingung gesetzt, und erst am ENDE wiedergegeben
		if (widthString.includes("%")) {
			// 66.66%
			const value: number = parseFloat(widthString);
			ownWidth = currentWidth * (value / 100.0); // 0.6666  , wert zwischen 0.0 - 1.0
		} else if (widthString.includes("px")) {
			// 300px
			ownWidth = parseFloat(widthString); // 300
		}

		// wenn die node max_width hat, stattdessen max_width verwenden
		if (maxWidth !== null) {
			ownWidth = Math.min(ownWidth, maxWidth);
		}
		return ownWidth;
	}

	supportRetina(listOfImages: Record<string, number>): Record<string, number> {
		// TODO: B3
		let upscaledImgList: Record<string, number> = {};
		if (Object.keys(listOfImages).length > 0) {
			for (const [id, width] of Object.entries(listOfImages)) {
				upscaledImgList[id] = Math.min(width * 2, 1920);
			}
			return upscaledImgList;
		}
		return listOfImages;
	}

	// ! REKURSION
	calculateWidth(node: Container, currentWidth: number, breakpoint: string): Record<string, number> {
		let listOfImages: Record<string, number> = {}; // { "hero-image": 1240, "card-image": 381, etc }
		// basisfall (exit recursion)
		if (node.type == "image") {
			listOfImages[node.name] = Math.floor(currentWidth);
			return listOfImages;
		}

		let innerWidth = this.applyContainerRules(node, currentWidth, breakpoint);

		for (const child of node.children) {
			// newContainerWidth wird rekursiv nach unten weitergegeben. Das heißt jeder Contaienr hat immer den Child container und neue Width number mitgeliefert
			const result = this.calculateWidth(child, innerWidth, breakpoint);
			// child ist ein Bild, kann direkt flach als number gespeichert werden, aber ein Container nicht.
			// zB child war ein Container. Rekursion geht tiefer{ "hero": { "hero-image": 1240 } } , nicht flach, muss formatiert werden
			Object.assign(listOfImages, result);
			// Object.assign kopiert den Wert von result direkt in die Liste { "hero-image": 1240 }, behandelt number und Container.

			/*
			{
  				"hero-image": 1240,
  				"card-image": 381,
			}
			*/
		}
		return listOfImages;
	}

	getChildren(): Container[] {
		return this.children;
	}

	addChild(child: Container): void {
		this.children.push(child);
	}

	getWidth(): string {
		return this.width;
	}

	getMaxWidth(): number | null {
		return this.max_width;
	}
}

export function buildTree(data: any): Container {
	const children: Container[] = [];
	(data.children ?? []).forEach((child: any) => {
		children.push(buildTree(child));
	});
	//console.log(children);
	return new Container(
		data.id,
		data.type,
		data.width ?? "100%",
		data.max_width ?? null,
		data.padding ?? 0,
		children,
		data.breakpoint_overrides ?? null,
		data.gap ?? null,
	);
}
