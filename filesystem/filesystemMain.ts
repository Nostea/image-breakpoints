import { FileSystem } from "./Filesystem";
import { Directory } from "./Directory";
import { File } from "./File";

const root: Directory = new Directory("root", null);
const users: Directory = new Directory("users", root);
const bin: Directory = new Directory("bin", root);
const anna: Directory = new Directory("anna", users);
const chris: Directory = new Directory("chris", users);

const annaFile1 = new File("annaFile1", 1000, anna);
const annaFile2 = new File("annaFile2", 5, anna);
const chrisFile1 = new File("chrisFile1", 400, chris);
const chrisFile2 = new File("chrisFile2", 5000, chris);
const usersFile1 = new File("usersFile1", 3000, users);
const binFile1 = new File("binFile1", 1000, bin);
const rootFile1 = new File("rootFile1", 2000, root);

anna.addFile(annaFile1);
anna.addFile(annaFile2);
chris.addFile(chrisFile1);
chris.addFile(chrisFile2);
users.addFile(usersFile1);
bin.addFile(binFile1);
root.addFile(rootFile1);

root.addChild(users);
root.addChild(bin);
users.addChild(anna);
users.addChild(chris);

const fs: FileSystem = new FileSystem(root);
const smallestFileInFileSystem = fs.getSmallestFileRecursively(root);
console.log("Smallest File: " + smallestFileInFileSystem?.getName());

const foundFile1 = fs.searchForFileRecursively("annaFile2", root);
const foundFile2 = fs.searchForFileRecursively("annaFile2", root);
console.log(foundFile1);
console.log(foundFile2);

const fileCount = fs.getTotalFileAmountOfFileSystem(root);
console.log(fileCount);
