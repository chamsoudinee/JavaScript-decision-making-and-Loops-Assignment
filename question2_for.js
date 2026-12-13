let N = 5;
let total = 0;

if (N <= 0) {
  console.log("Invalid.");
} else {
  for (let c = 1; c <= N; c++) {
    console.log(c);
    total = total + c;
  }
  console.log("Total:", total);
}
