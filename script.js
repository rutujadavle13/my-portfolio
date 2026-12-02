//navbar link active
const navLinks = document.querySelectorAll(".navbar a");
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});

//h3 animation script
var typed = new Typed(".text", {
  strings: ["Full Stack Web Developer"],
  typeSpeed: 90,
  backSpeed: 30,
  backDelay: 1000,
  loop: true,
});

// script for menu btns
const menuOpenBtn = document.getElementById("menu-open-button");
const menuCloseBtn = document.getElementById("menu-close-button");

menuOpenBtn.addEventListener("click", () => {
  document.body.classList.add("show-mobile-menu");
});

menuCloseBtn.addEventListener("click", () => {
  document.body.classList.remove("show-mobile-menu");
});

// Optional: Close menu when a nav link is clicked
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
  });
});
