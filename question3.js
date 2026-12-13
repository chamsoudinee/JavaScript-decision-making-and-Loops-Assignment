let correctPassword = "2027";
let attemptedPassword = ["2025", "2027", "2026"];

let loginSuccess = false;

for (let c = 0; c < 3; c++) {
  if (attemptedPassword[c] === correctPassword) {
    console.log("Login successful");
    loginSuccess = true;
    break;
  } else {
    console.log("Incorrect password");
  }
}

if (loginSuccess === false) {
  console.log("Account temporarily locked.");
}
