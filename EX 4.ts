function calculateEven(arr: number[]): number {
    let sum = 0;
    for (const num of arr) {
        if (num % 2 === 0) {
            sum += num;
        }
    }
    return sum;
}
console.log(calculateEven([1, 4, 2, 5, -1, 8]));