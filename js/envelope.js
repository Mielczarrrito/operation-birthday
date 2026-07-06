const letter = document.getElementById("letter");

const envelope = document.getElementById("envelope");

const seal = document.querySelector(".seal");

let envelopeOpened = false;

let letterOpened = false;

envelope.addEventListener("click", openEnvelope);

async function openEnvelope() {
  if (envelopeOpened) return;

  envelopeOpened = true;

  seal.classList.add("broken");

  await delay(300);

  envelope.classList.add("open");

  letter.addEventListener("click", expandLetter);
}
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function expandLetter() {
  if (!envelope.classList.contains("open")) return;

  showScreen("letter-screen");
}
