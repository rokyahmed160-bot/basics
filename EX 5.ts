function assignGrades(scores: number[]): void {
    if (scores.length === 0) return;
    const bestScore = Math.max(...scores);
    scores.forEach((score, index) => {
        let grade: "A" | "B" | "C" | "D" | "F";
        if (score >= bestScore - 10) {
            grade = "A";
        } else if (score >= bestScore - 20) {
            grade = "B";
        } else if (score >= bestScore - 30) {
            grade = "C";
        } else if (score >= bestScore - 40) {
            grade = "D";
        } else {
            grade = "F";
        }
        console.log(`Student ${index + 1} score is ${score} and grade is ${grade}`);
    });
}
assignGrades([40, 55, 70, 58]);