const terminalOutput = document.getElementById("terminal-output");

const bootMessages = [
  "Initializing Operation Birthday...",
  "Authenticating Commander...",
  "Searching birthday memories...",
  "Scanning favourite artist...",
  "🎵 Ed Sheeran confirmed.",
  "Scanning dietary preferences...",
  "🥦 Vegetarian lifeform detected.",
  "Checking astronomical knowledge...",
  "⚠ Warning... Probably smarter than Mission Control.",
  "Loading surprise...",
  "",
  "════════════════════════════════════",
  "MISSION READY",
  "════════════════════════════════════",
  "",
  "Welcome aboard, Ann.",
  "",
  "Launching Birthday Challenge...",
];

async function typeLine(text) {
  const line = document.createElement("div");

  terminalOutput.appendChild(line);

  for (const letter of text) {
    line.textContent += letter;

    if (letter === "." || letter === "," || letter === "!") {
      await delay(120);
    } else {
      await delay(30);
    }
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function startBootSequence() {
  terminalOutput.innerHTML = "";

  for (const message of bootMessages) {
    await typeLine(message);

    await delay(250);
  }
  await delay(1500);

  showScreen("mission-screen");
}
