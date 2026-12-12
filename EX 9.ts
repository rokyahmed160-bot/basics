function countGeneral(arr: number[]): void {
    const counts = new Map<number, number>();
    for (const num of arr) {
        counts.set(num, (counts.get(num) ?? 0) + 1);
    }
    for (const [num, count] of counts.entries()) {
        console.log(`${num}->${count}`);
    }
}
countGeneral([1, 2, 3, 1, 3, 6]);
