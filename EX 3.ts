function containsValue<T>(arr: T[], target: T): void {
    const found = arr.includes(target);
    console.log(found ? "Yes" : "No");
}

containsValue([8, 0, 1, 5], 1); 