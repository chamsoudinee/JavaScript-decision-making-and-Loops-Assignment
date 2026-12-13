let score = 85;

if (score < 0 || score > 100) {
  console.log("Invalid score");
} else if (score >= 72) {
  console.log("Excellent");
} else if (score >= 64) {
  console.log("Good");
} else if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}
