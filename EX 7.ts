function reverseArray(arr: number[]): void {
    const reversed: number[] = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    console.log(reversed.join(" "));
}
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
