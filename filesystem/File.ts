import type { Directory } from "./Directory.ts";

export class File {
	name: string;
	fileSize: number;
	parent: Directory;

	constructor(name: string, fileSize: number, parent: Directory) {
		this.name = name;
		this.fileSize = fileSize;
		this.parent = parent;
	}

	setFileSize(fileSize: number): void {
		this.fileSize = fileSize;
	}

	getFileSize(): number {
		return this.fileSize;
	}

	setName(name: string): void {
		this.name = name;
	}

	getName(): string {
		return this.name;
	}

	setParent(parent: Directory): void {
		this.parent = parent;
	}

	getParent(): Directory {
		return this.parent;
	}
}
