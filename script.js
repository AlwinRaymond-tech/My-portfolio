console.log("script loaded");
const revealItems = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100;

    if (itemTop < triggerPoint) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const cards = document.querySelectorAll(".electric-project-card");

cards.forEach((card) => {
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let rafId = null;

  function animateCard() {
    currentX += (targetX - currentX) * 0.28;
    currentY += (targetY - currentY) * 0.28;

    card.style.transform = `
      perspective(1200px)
      rotateX(${currentY}deg)
      rotateY(${currentX}deg)
      translateY(-10px)
      scale(1.05)
    `;

    if (
      Math.abs(targetX - currentX) > 0.05 ||
      Math.abs(targetY - currentY) > 0.05
    ) {
      rafId = requestAnimationFrame(animateCard);
    } else {
      rafId = null;
    }
  }

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height /2;

    targetX = ((x - centerX) / centerX) * 8;
    targetY = ((centerY - y) / centerY) * 8;

    if (!rafId) {
      rafId = requestAnimationFrame(animateCard);
    }
  });

  card.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;

    if (!rafId) {
      rafId = requestAnimationFrame(animateCard);
    }
  });
});