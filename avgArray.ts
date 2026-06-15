const array: number[] = [1, 2, 3, 4, 5];

function avgArrayRecursively(array: number[], arrayLength: number): number {
	if (arrayLength === 1) {
		return array[0]!;
	}

	return (avgArrayRecursively(array, arrayLength - 1) * (arrayLength - 1) + array[arrayLength - 1]!) / arrayLength;
}

//const k : number = 10;

function getSumRecursively(k: number): number {
	if (k > 0) {
		console.log(k);
		return k + getSumRecursively(k - 1);
	} else {
		return 0;
	}
}
/*
10 + sum(9)
10 + ( 9 + sum(8) )
10 + ( 9 + ( 8 + sum(7) ) )
10 + ( 9 + ( 8 + ( 7 + sum(6) ) ) )
...
10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + sum(0)
10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0
*/

console.log(getSumRecursively(10));

function addRangeRecursively(start: number, end: number): number {
	if (end > start) {
		console.log(end);
		return end + addRangeRecursively(start, end - 1);
	} else {
		return end;
	}
}

// 10 + ( 9 + ( 8 + ( 7 + ( 6 + (5)))))

console.log(addRangeRecursively(5, 10));

console.log("===countdown===");

function countdownRecursively(counter: number): void {
	if (counter > 0) {
		console.log(counter + " ");
		countdownRecursively(counter - 1);
	}
}

countdownRecursively(10);

console.log("--- sum ---");

function sumRecursively(k: number): number {
	if (k > 0) {
		console.log(k);
		return k + sumRecursively(k - 1);
	} else {
		return 0;
	}
}

let result = sumRecursively(5);
console.log(result);
