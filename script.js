const types = {
  normal: { colors: ['#ff3366', '#33ccff', '#ffff66'], count: 220, spread: 80 },
  gold:   { colors: ['#ffd700', '#ffaa00', '#ffff88'], count: 180, spread: 100 },
  palm:   { colors: ['#00ff88', '#00ccff', '#ffff00'], count: 250, spread: 120 },
  heart:  { colors: ['#ff3366', '#ff6699', '#ff99cc'], count: 200, spread: 70 },
  chaos:  { colors: ['#ff00ff', '#00ffff', '#ffff00', '#ff8800'], count: 300, spread: 160 }
};

function randomFirework() {
  const x = Math.random();
  const y = Math.random() * 0.6 + 0.1; // верхняя половина

  confetti({
    particleCount: 180,
    spread: 70,
    origin: { x, y },
    colors: ['#ffffff', '#ffff88', '#ffaa00']
  });
}

function launchFirework(type = 'normal') {
  const config = types[type];
  const x = Math.random() * 0.8 + 0.1;

  confetti({
    particleCount: config.count,
    spread: config.spread,
    origin: { x, y: 0.2 },
    colors: config.colors,
    angle: 90,
    ticks: 300
  });

  // Второй слой для объёма
  setTimeout(() => {
    confetti({
      particleCount: config.count * 0.6,
      spread: config.spread + 30,
      origin: { x: x + (Math.random() - 0.5) * 0.2, y: 0.25 },
      colors: config.colors
    });
  }, 180);
}

// Автоматический салют
let autoInterval = null;

function startAutoSalute() {
  if (autoInterval) clearInterval(autoInterval);
  
  autoInterval = setInterval(() => {
    const type = Object.keys(types)[Math.floor(Math.random() * Object.keys(types).length)];
    launchFirework(type);
  }, 800);
}

function launchSelected() {
  const select = document.getElementById('fireworkType');
  launchFirework(select.value);
}

function startShow() {
  const duration = 15000;
  const end = Date.now() + duration;

  const interval = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }
    const type = Object.keys(types)[Math.floor(Math.random() * 5)];
    launchFirework(type);
  }, 350);
}

// Падающие звёзды на фоне
function createStar() {
  confetti({
    particleCount: 1,
    spread: 10,
    origin: { x: Math.random(), y: Math.random() * 0.4 },
    colors: ['#ffffff'],
    ticks: 80,
    gravity: 0.6,
    scalar: 0.8
  });
}

// Запуск
window.onload = () => {
  // Запускаем автоматический салют
  startAutoSalute();

  // Падающие звёзды
  setInterval(() => {
    if (Math.random() < 0.7) createStar();
  }, 120);

  // Первый запуск
  setTimeout(() => launchFirework('normal'), 600);
};