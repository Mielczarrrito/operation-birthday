async function showScreen(id) {
  const current = document.querySelector(".screen.active");

  if (current) {
    current.classList.add("fade-out");

    await new Promise((resolve) => setTimeout(resolve, 450));

    current.classList.remove("active");
    current.classList.remove("fade-out");
  }

  const next = document.getElementById(id);

  next.classList.add("active");
  next.classList.add("fade-in");

  setTimeout(() => {
    next.classList.remove("fade-in");
  }, 450);
}
