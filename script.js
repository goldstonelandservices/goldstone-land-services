// Mobile menu toggle
const btn = document.querySelector(".menu");
const nav = document.querySelector(".nav");

btn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
});
