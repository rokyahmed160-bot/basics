function getDistinctNumbers(arr: number[]): void {
    const distinct: number[] = [];
    const seen = new Set<number>();
    for (const num of arr) {
        if (!seen.has(num)) {
            seen.add(num);
            distinct.push(num);
        }
    }
    console.log(`The number of distinct numbers is ${distinct.length}`);
    console.log(`The distinct numbers are: ${distinct.join(" ")}`);
}
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);