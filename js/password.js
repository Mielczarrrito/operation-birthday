const correctPassword = "trustmeAnn";
const passwordInput = document.getElementById("password");

const loginButton = document.getElementById("login-btn");

const message = document.getElementById("message");
loginButton.addEventListener("click", checkPassword);
function checkPassword() {
  if (passwordInput.value === correctPassword) {
    openBootScreen();
  } else {
    message.textContent = "❌ ACCESS DENIED! Unauthorized personnel detected.";

    message.style.color = "var(--danger)";
  }
}
function openBootScreen() {
  passwordInput.value = "";
  console.log("Correct password!");
  showScreen("boot-screen");

  startBootSequence();
}
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkPassword();
  }
});
