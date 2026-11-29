// Плавное появление блоков
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// Плавная прокрутка к письму
(() => {
  const letter = document.getElementById('letter');
  if (!letter) return;
  let rafId = 0;

  function glideTo(element) {
    if (rafId) cancelAnimationFrame(rafId);
    const startY = window.scrollY || document.documentElement.scrollTop || 0;
    const targetY = Math.max(0, element.getBoundingClientRect().top + startY - 18);
    const distance = targetY - startY;
    const duration = 2700;
    let startTime = null;
    if (Math.abs(distance) < 2) return;

    function frame(now) {
      if (startTime === null) startTime = now;
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      window.scrollTo(0, startY + distance * eased);
      if (t < 1) rafId = requestAnimationFrame(frame);
      else { window.scrollTo(0, targetY); rafId = 0; }
    }
    rafId = requestAnimationFrame(frame);
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('#openLetterButton, a[href="#letter"], a[href$="#letter"]');
    if (!trigger) return;
    event.preventDefault();
    glideTo(letter);
  });
})();

// Сердечки: лёгкий фон и усиленный дождь по нажатию на сюрприз
const confettiLayer = document.getElementById('confettiLayer');

function dropHearts(amount = 12, extra = false) {
  if (!confettiLayer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('span');
    heart.className = 'falling-heart';
    heart.textContent = ['♡', '♥', '✿'][Math.floor(Math.random() * 3)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty('--drift', `${Math.random() * 150 - 75}px`);
    heart.style.setProperty('--duration', `${(extra ? 5 : 7) + Math.random() * 4}s`);
    heart.style.setProperty('--heart-opacity', `${extra ? 0.68 : 0.3 + Math.random() * 0.18}`);
    heart.style.fontSize = `${extra ? 21 : 13 + Math.random() * 11}px`;
    heart.style.animationDelay = `${Math.random() * (extra ? 1.1 : 2.5)}s`;
    confettiLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 12500);
  }
}

// Небольшие сердечки время от времени, чтобы страница не казалась пустой.
dropHearts(15);
const heartInterval = window.setInterval(() => dropHearts(4), 3900);

