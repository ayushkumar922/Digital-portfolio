// Theme switch, typing headline, mobile navigation, reveal-on-scroll and subtle custom cursor.
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("ayush-portfolio-theme");
if (savedTheme) root.dataset.theme = savedTheme;
function updateThemeButton() {
  const light = root.dataset.theme === "light";
  themeToggle.textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("ayush-portfolio-theme", root.dataset.theme);
  updateThemeButton();
});

const roles = ["B.Tech CSE student", "Aspiring web developer", "Python learner", "Curious problem solver"];
const typed = document.getElementById("typedRole");
let roleIndex = 0, charIndex = roles[0].length, deleting = false;
function typeLoop() {
  const word = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typed.textContent = word.slice(0, charIndex);
    if (charIndex >= word.length) { deleting = true; setTimeout(typeLoop, 1350); return; }
  } else {
    charIndex--;
    typed.textContent = word.slice(0, charIndex);
    if (charIndex <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 42 : 78);
}
setTimeout(typeLoop, 1500);

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// A restrained cursor accent on desktop; native touch/mobile pointers remain unchanged.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  window.addEventListener("mousemove", e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = `${mouseX}px`; dot.style.top = `${mouseY}px`;
  });
  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
  document.querySelectorAll("a, button").forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });
}
