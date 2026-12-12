function selectionSort(arr: number[]): number[] {
    const sorted = [...arr];
    for (let i = 0; i < sorted.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < sorted.length; j++) {
            if (sorted[j] < sorted[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            [sorted[i], sorted[minIndex]] = [sorted[minIndex], sorted[i]];
        }
    }
    return sorted;
}
console.log(selectionSort([1, 0, 3, 6, 2, 5]));