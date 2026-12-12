
// mobile menu
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
}

const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.12 },
);


// form feedback
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Keep exactly one feature card highlighted while the pointer is over the grid.
const featureGrid = document.querySelector(".feature-grid");
if (featureGrid) {
  const featureCards = [...featureGrid.querySelectorAll(".feature-card")];
  const defaultFeaturedCard = featureCards.find((card) =>
    card.classList.contains("featured"),
  );
  let touchSelection = false;

  featureGrid.addEventListener("pointerover", (event) => {
    if (event.pointerType === "touch" || touchSelection) return;
    const card = event.target.closest(".feature-card");
    if (!card || !featureGrid.contains(card)) return;
    featureCards.forEach((item) => item.classList.toggle("featured", item === card));
  });

  featureGrid.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;
    const card = event.target.closest(".feature-card");
    if (!card || !featureGrid.contains(card)) return;
    touchSelection = true;
    featureCards.forEach((item) => item.classList.toggle("featured", item === card));
  });

  featureGrid.addEventListener("pointerleave", (event) => {
    if (touchSelection || event.pointerType === "touch") return;
    featureCards.forEach((item) =>
      item.classList.toggle("featured", item === defaultFeaturedCard),
    );
  });
}


const form = document.querySelector("#feedback-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#form-note");
    note.textContent =
      "Спасибо за отзыв! Форма пока работает в демонстрационном режиме — подключи обработчик, чтобы получать сообщения.";
    note.style.color = "#c4b5fd";
    form.reset();
  });
}
