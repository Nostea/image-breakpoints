function countdown(num: number): void {
	if (num > 0) {
		console.log(num + " ");
		countdown(num - 1);
	}
}

countdown(5);

console.log("----");

function sum(num: number): number {
	if (num > 0) {
		console.log(num);
		return num + sum(num - 1);
	} else {
		return 0;
	}
}

console.log(sum(5));
