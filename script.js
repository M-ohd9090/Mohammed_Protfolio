/* Typing Effect */
const typingEl = document.getElementById("typing");
const roles = ["Python Developer", "Frontend Web Developer", "SQL Enthusiast", "BCA Student", "Lifelong Learner"];
let roleIndex = 0, charIndex = 0, current = "", deleting = false;

function typeEffect() {
  if (!deleting && charIndex <= roles[roleIndex].length) {
    current = roles[roleIndex].slice(0, charIndex++);
  } else if (deleting && charIndex >= 0) {
    current = roles[roleIndex].slice(0, charIndex--);
  }
  typingEl.textContent = current;

  if (charIndex === roles[roleIndex].length + 1) {
    deleting = true;
    setTimeout(typeEffect, 1500);
    return;
  } else if (charIndex < 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 500);
    return;
  }
  setTimeout(typeEffect, deleting ? 80 : 120);
}
typeEffect();

/* Fade-in on scroll */
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("in-view");
  });
}, {threshold:0.2});
sections.forEach(sec => observer.observe(sec));

/* Dark/Light Theme Toggle */
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggleBtn.textContent = document.body.classList.contains("light") ? "🌞" : "🌙";
});

/* Mobile Nav Toggle */
const menuBtn = document.getElementById("menu-toggle");
const navList = document.querySelector(".nav-list");
menuBtn.addEventListener("click", () => {
  navList.classList.toggle("show");
});
