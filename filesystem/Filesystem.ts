import type { Directory } from "./Directory";
import type { File } from "./File";

export class FileSystem {
	rootDir: Directory;

	constructor(elements: Directory) {
		this.rootDir = elements;
	}

	public getSmallestFileRecursively(startingDir: Directory): File | null {
		const smallestFiles: File[] = [];

		if (startingDir.hasChildren()) {
			for (const child of startingDir.getChildren()) {
				const smallestFile = this.getSmallestFileRecursively(child);
				if (smallestFile) {
					smallestFiles.push(smallestFile);
				}
			}
		}

		// Kleinste Datei die direkt in diesem Ordner liegt, ohne Unterordner
		const smallestInDir = this.getSmallestFileFromList(startingDir.getAllFiles());
		if (smallestInDir) {
			smallestFiles.push(smallestInDir);
		}
		// Aus allen Kandidaten (Unterordner-Gewinner + direkter Gewinner) den Kleinsten wählen
		return this.getSmallestFileFromList(smallestFiles);
	}

	public getSmallestFileFromList(files: File[]): File | null {
		if (files.length === 0) {
			return null;
		}

		let smallestFile: File = files[0]!;

		for (const file of files) {
			if (file.getFileSize() < smallestFile.getFileSize()) {
				smallestFile = file;
			}
		}

		return smallestFile;
	}

	public searchForFileRecursively(searchFileName: string, currentDir: Directory): File | null {
		if (currentDir.hasChildren()) {
			// wenn es unterordner/children gibt, dann geh in unterordner rein
			for (const child of currentDir.getChildren()) {
				const searchFile = this.searchForFileRecursively(searchFileName, child);
				/*
                    searchForFileRecursively("annaFile2", root)
                        → searchForFileRecursively("annaFile2", users)
                            → searchForFileRecursively("annaFile2", anna)   ← geht tiefer bis kein Child mehr
                */
				if (searchFile) {
					return searchFile; // gefunden, direkt zurückgeben
				}
			}
		}

		return this.getMatchingFile(currentDir.getAllFiles(), searchFileName); // Leaf erreicht, name der datei wird mit suchbegriff verglichen. Datei oder null zurück
	}

	public getMatchingFile(files: File[], searchFileName: string): File | null {
		for (const file of files) {
			if (file.getName() === searchFileName) {
				return file;
			}
		}
		return null; // es gibt die gesuchte Datei nicht
	}

	public getTotalFileAmountOfFileSystem(directory: Directory): number {
		let count = directory.getAllFiles().length; // alle dateien in diesem verzeichnis

		for (const child of directory.getChildren()) {
			count += this.getTotalFileAmountOfFileSystem(child); // Dateien aller Unterordner rekursiv zum count addieren
		}
		return count;
	}
}
