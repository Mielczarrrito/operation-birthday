/*====================================================

                    CANVAS SETUP

====================================================*/

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let width;
let height;
function resize() {
  width = canvas.width = window.innerWidth;

  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);

resize();
const stars = [];
const meteors = [];

/*====================================================

                    STARS

====================================================*/

function createStar(x, y, radius) {
  stars.push({
    x,
    y,
    radius,

    opacity: Math.random(),

    twinkle: Math.random() * Math.PI * 2,

    twinkleSpeed: 0.01 + Math.random() * 0.02,
  });
}

for (let i = 0; i < 300; i++) {
  createStar(
    Math.random() * width,

    Math.random() * height,

    Math.random() * 2 + 0.5,
  );
}

function updateStars() {
  stars.forEach((star) => {
    star.twinkle += star.twinkleSpeed;
  });
}

function drawStars() {
  stars.forEach((star) => {
    const alpha = (Math.sin(star.twinkle) + 1) / 2;

    ctx.beginPath();

    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255,255,255,${alpha})`;

    ctx.fill();

    if (star.radius > 2) {
      ctx.beginPath();

      ctx.arc(
        star.x,

        star.y,

        star.radius * 4,

        0,

        Math.PI * 2,
      );

      const glow = ctx.createRadialGradient(
        star.x,
        star.y,
        0,

        star.x,
        star.y,
        star.radius * 4,
      );

      glow.addColorStop(0, `rgba(255,255,255,${alpha * 0.15})`);

      glow.addColorStop(1, "rgba(255,255,255,0)");

      ctx.fillStyle = glow;

      ctx.fill();
    }
  });
}

/*====================================================

                    METEORS

====================================================*/

function createMeteor() {
  meteors.push({
    x: Math.random() * width,

    y: Math.random() * (height / 2),

    length: 120 + Math.random() * 80,

    speed: 10 + Math.random() * 6,

    opacity: 1,
  });
}

function updateMeteors() {
  if (Math.random() < 0.003) {
    createMeteor();
  }

  for (let i = meteors.length - 1; i >= 0; i--) {
    const meteor = meteors[i];

    meteor.x += meteor.speed;

    meteor.y += meteor.speed * 0.5;

    meteor.opacity -= 0.01;

    if (meteor.opacity <= 0) {
      meteors.splice(i, 1);
    }
  }
}

function drawMeteors() {
  meteors.forEach((meteor) => {
    ctx.beginPath();

    ctx.moveTo(meteor.x, meteor.y);

    ctx.lineTo(
      meteor.x - meteor.length,

      meteor.y - meteor.length * 0.5,
    );

    const gradient = ctx.createLinearGradient(
      meteor.x,
      meteor.y,

      meteor.x - meteor.length,
      meteor.y - meteor.length * 0.5,
    );

    gradient.addColorStop(
      0,

      `rgba(255,255,255,${meteor.opacity})`,
    );

    gradient.addColorStop(
      1,

      "rgba(255,255,255,0)",
    );

    ctx.strokeStyle = gradient;

    ctx.lineWidth = 2;

    ctx.stroke();

    ctx.beginPath();

    ctx.arc(
      meteor.x,

      meteor.y,

      2.5,

      0,

      Math.PI * 2,
    );

    ctx.fillStyle = `rgba(255,255,255,${meteor.opacity})`;

    ctx.fill();
  });
}

/*====================================================

                    ANIMATION LOOP

====================================================*/

function animate() {
  ctx.clearRect(0, 0, width, height);

  updateStars();

  drawStars();

  updateMeteors();

  drawMeteors();

  requestAnimationFrame(animate);
}

/*====================================================

                    INITIALIZATION

====================================================*/

animate();
