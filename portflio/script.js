const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".navbar nav");
const navLinks = document.querySelectorAll(".navbar nav a");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});