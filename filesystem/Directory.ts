import type { File } from "./File.ts";

export class Directory {
	name: string;
	parent: Directory | null;
	children: Directory[];
	files: File[];

	constructor(name: string, parent: Directory | null) {
		this.name = name;
		this.parent = parent;
		this.children = [];
		this.files = [];
	}

	addChild(child: Directory): void {
		this.children.push(child);
	}

	addFile(file: File): void {
		this.files.push(file);
	}

	isRoot(): boolean {
		return this.parent === null;
	}

	getAllFiles(): File[] {
		return this.files;
	}

	getChildren(): Directory[] {
		return this.children;
	}

	hasChildren(): boolean {
		return this.children.length > 0;
	}
}
