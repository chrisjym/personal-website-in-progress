// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Reveal sections on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".section").forEach((el) => observer.observe(el));

// ============ Project flip cards (tap / keyboard toggle) ============
document.querySelectorAll(".flip-card").forEach((card) => {
  card.addEventListener("click", () => {
    const flipped = card.classList.toggle("flipped");
    card.setAttribute("aria-expanded", String(flipped));
  });
});

// ============ Starfield ============
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function buildStars() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.floor((canvas.width * canvas.height) / 9000);
  const tints = [
    "237, 227, 208", // parchment ivory
    "237, 227, 208",
    "237, 227, 208",
    "227, 197, 88", // burnished gold
    "177, 143, 221", // lavender
  ];
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.3 + 0.3,
    base: Math.random() * 0.5 + 0.25,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.015 + 0.004,
    tint: tints[Math.floor(Math.random() * tints.length)],
  }));
}

function drawStars(twinkle) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    const alpha = twinkle ? s.base + Math.sin(s.phase) * 0.25 : s.base;
    if (twinkle) s.phase += s.speed * 16;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${s.tint}, ${Math.max(alpha, 0.05)})`;
    ctx.fill();
  }
}

function loop() {
  drawStars(true);
  requestAnimationFrame(loop);
}

buildStars();
if (reducedMotion) {
  drawStars(false);
} else {
  loop();
}

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    buildStars();
    if (reducedMotion) drawStars(false);
  }, 150);
});

// ============ Hero card tilt ============
const heroCard = document.getElementById("heroCard");
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (heroCard && finePointer && !reducedMotion) {
  const wrap = heroCard.parentElement;

  wrap.addEventListener("mousemove", (e) => {
    const rect = heroCard.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    heroCard.style.animation = "none";
    heroCard.style.transform = `rotateY(${dx * 7}deg) rotateX(${dy * -7}deg)`;
  });

  wrap.addEventListener("mouseleave", () => {
    heroCard.style.transform = "";
    heroCard.style.animation = "";
  });
}
