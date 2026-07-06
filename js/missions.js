const ESCAPE_DISTANCE = 140;
const missions = [
  {
    title: "MISSION 01",
    subtitle: "Synchronization Protocol",
    icon: "🚶",
    escapingButton: true,

    question:
      "Synchronizacja wydarzeń: W grudniu jakiś lamus proponuje Ci spacer. Czy zgadzasz się?",

    answers: [
      {
        text: "Tak",
        correct: true,
        message: "Excellent decision, Commander!",
      },
      {
        text: "Nie",
        correct: false,
        message: "Mission protocol rejected.",
      },
    ],
  },

  {
    title: "MISSION 02",
    subtitle: "Captain Identification",
    icon: "🧑‍🚀",
    escapingButton: false,

    question: "Podaj poprawne imię kapitana tej misji",

    answers: [
      {
        text: "Adrian",
        correct: false,
        message: "Nikt taki nie istnieje.",
      },
      {
        text: "Damian",
        correct: false,
        message: "PATHETIC!",
      },
      {
        text: "Henry",
        correct: false,
        message: "SUPER pomyłka!",
      },
      {
        text: "Jakub",
        correct: true,
        message: "Captain confirmed.",
      },
      {
        text: "Loki",
        correct: false,
        message: "Niech spada do Asgardu!",
      },
    ],
  },

  {
    title: "MISSION 03",
    subtitle: "Constellation Recognition",
    icon: "🐉",
    escapingButton: false,

    question: "Jaki to gwiazdozbiór?",

    image: "assets/images/dragon.jpg",

    answers: [
      {
        text: "Baran",
        correct: false,
        message: "To drugie imię kapitana.",
      },
      {
        text: "Lew",
        correct: false,
        message: "Nie tym razem, ale cieszy mnie ten wybór :)",
      },
      {
        text: "Lutnia",
        correct: false,
        message: "Ty to lepiej pokaż jak grasz na gitarze!",
      },
      {
        text: "Smok",
        correct: true,
        message: "Constellation identified.",
      },
    ],
  },

  {
    title: "MISSION 04",
    subtitle: "Historical Event Analysis",
    icon: "🐧",
    escapingButton: false,

    question: "Co przedstawia materiał?",

    video: "assets/videos/penguin.mp4",

    answers: [
      {
        text: "jazdę na wrotkach",
        correct: false,
        message: "Blisko, blisko...",
      },
      {
        text: "akrobatykę",
        correct: false,
        message: "Tam też było podobnie.",
      },
      {
        text: "łyżwy",
        correct: false,
        message: "Prawieee...",
      },
      {
        text: "schody w prywatce",
        correct: true,
        message: "Mission accomplished!",
      },
    ],
  },
];

let currentMission = 0;
let isEscaping = false;

const missionTitle = document.getElementById("mission-title");
const missionQuestion = document.getElementById("mission-question");
const missionAnswers = document.getElementById("mission-answers");
const missionFeedback = document.getElementById("mission-feedback");
const missionProgress = document.getElementById("mission-progress");
const missionMedia = document.getElementById("mission-media");

function loadMission(index) {
  currentMission = index;

  const mission = missions[index];

  missionTitle.innerHTML = `
        ${mission.icon} ${mission.title}<br>
        <small>${mission.subtitle}</small>
    `;

  missionQuestion.textContent = mission.question;

  missionFeedback.textContent = "";

  missionAnswers.innerHTML = "";
  missionMedia.innerHTML = "";

  missionProgress.textContent = `MISSION ${index + 1} / ${missions.length}`;

  // Obrazek
  if (mission.image) {
    const img = document.createElement("img");

    img.src = mission.image;

    img.style.maxWidth = "100%";

    img.style.maxHeight = "260px";

    img.style.objectFit = "contain";

    img.style.display = "block";

    img.style.margin = "20px auto";

    img.style.borderRadius = "18px";

    missionMedia.appendChild(img);
  }

  // Film
  if (mission.video) {
    const video = document.createElement("video");

    video.src = mission.video;

    video.controls = true;

    video.style.maxHeight = "280px";

    video.style.display = "block";

    video.style.margin = "20px auto";

    missionMedia.appendChild(video);
  }

  // Przyciski odpowiedzi
  mission.answers.forEach((answer) => {
    const button = document.createElement("button");

    button.className = "mission-btn";

    if (mission.escapingButton && answer.text === "Nie") {
      button.classList.add("escape");
      button.style.left = "50%";

      button.style.top = "150px";

      button.style.transform = "translateX(-50%)";
    }

    button.textContent = answer.text;

    button.dataset.correct = answer.correct;

    button.dataset.message = answer.message;

    button.addEventListener("click", () => {
      checkAnswer(answer);
    });

    missionAnswers.appendChild(button);
  });
}

async function checkAnswer(answer) {
  if (answer.correct) {
    missionFeedback.innerHTML = `
        ${answer.message}
        <br><br>
        ✔ MISSION COMPLETE
    `;
  } else {
    missionFeedback.textContent = answer.message;
  }

  if (!answer.correct) {
    return;
  }

  await delay(1500);

  if (currentMission < missions.length - 1) {
    loadMission(currentMission + 1);
  } else {
    await finishMissionSequence();
  }
}

function escapeButton(button) {
  if (isEscaping) return;

  isEscaping = true;
  const container = missionAnswers;

  const maxX = container.clientWidth - button.offsetWidth;

  const maxY = container.clientHeight - button.offsetHeight;

  const x = Math.random() * maxX;

  const y = Math.random() * maxY;

  button.style.left = `${x}px`;

  button.style.top = `${y}px`;

  button.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
  setTimeout(() => {
    isEscaping = false;
  }, 350);
}

document.addEventListener("mousemove", handleMouseMove);

function handleMouseMove(event) {
  const mission = missions[currentMission];

  if (!mission.escapingButton) return;

  const button = document.querySelector(".escape");

  if (!button) return;

  const rect = button.getBoundingClientRect();

  const buttonX = rect.left + rect.width / 2;
  const buttonY = rect.top + rect.height / 2;

  const dx = event.clientX - buttonX;
  const dy = event.clientY - buttonY;

  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance < ESCAPE_DISTANCE) {
    escapeButton(button);
  }
}

async function finishMissionSequence() {
  missionFeedback.innerHTML = `
        ✔ ALL MISSIONS COMPLETED
        <br><br>
        Archive access: 100%
    `;

  await delay(1500);

  missionFeedback.innerHTML = "Decrypting Birthday Archive...";

  await delay(1800);

  missionFeedback.innerHTML = "Opening secure storage...";

  await delay(1500);

  showScreen("envelope-screen");
}

loadMission(0);
