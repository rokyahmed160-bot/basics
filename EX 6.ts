function analyzeScores(scores: number[]): void {
    if (scores.length === 0) return;
    const sum = scores.reduce((acc, curr) => acc + curr, 0);
    const average = sum / scores.length;
    let above = 0;
    let below = 0;
    let equal = 0;
    for (const score of scores) {
        if (score > average) {
            above++;
        } else if (score < average) {
            below++;
        } else {
            equal++;
        }
    }
    console.log(`Above average: ${above}`);
    console.log(`Below average: ${below}`);
    console.log(`Equal average: ${equal}`);
}
analyzeScores([8, 5, 1, 3]);
