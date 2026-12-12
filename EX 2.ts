function getSecondSmallest(arr: number[]): number | undefined {
    if (arr.length < 2) return undefined;
    let smallest = Infinity;
    let secondSmallest = Infinity;
    for (const num of arr) {
        if (num < smallest) {
            secondSmallest = smallest;
            smallest = num;
        } else if (num > smallest && num < secondSmallest) {
            secondSmallest = num;
        }
    }
    return secondSmallest === Infinity ? undefined : secondSmallest;
}
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));