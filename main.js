/* ===================================================================
   AREEB BIRTHDAY – SCENE MANAGER
   All 7 scenes + final message, fully animated SPA
=================================================================== */

'use strict';

/* ---- AUDIO ---- */
const audio = document.getElementById('bg-music');
let musicStarted = false;

function playMusic() {
  if (!musicStarted && audio) {
    audio.volume = 0.55;
    audio.play().catch(() => { });
    musicStarted = true;
  }
}
function stopMusic() {
  if (audio) { audio.pause(); audio.currentTime = 0; musicStarted = false; }
}

/* ---- SCENE TRANSITIONS ---- */
let currentScene = null;

function showScene(id, flipTransition = false) {
  const next = document.getElementById(id);
  if (!next) return;

  if (currentScene) {
    if (flipTransition) {
      currentScene.classList.add('flip-out');
      setTimeout(() => {
        currentScene.classList.remove('active', 'flip-out');
        next.classList.add('active', 'flip-in');
        currentScene = next;
        setTimeout(() => next.classList.remove('flip-in'), 600);
      }, 400);
    } else {
      currentScene.classList.remove('active');
      currentScene.classList.add('fade-out');
      setTimeout(() => {
        currentScene.classList.remove('fade-out');
        next.classList.add('active');
        currentScene = next;
      }, 800);
    }
  } else {
    next.classList.add('active');
    currentScene = next;
  }
}

/* ================================================================
   SCENE 1 – MIDNIGHT COUNTDOWN
================================================================ */
function startScene1() {
  showScene('scene-1');

  let h = 11, m = 59, s = 45;
  const display = document.getElementById('clock-display');
  const clockWrap = document.getElementById('clock-wrap');
  const midMsg = document.getElementById('midnight-msg');

  function fmt(n) { return String(n).padStart(2, '0'); }
  display.textContent = `${fmt(h)}:${fmt(m)}:${fmt(s)}`;

  const tick = setInterval(() => {
    s++;
    if (s === 60) { s = 0; m++; }
    if (m === 60) { m = 0; h++; }

    display.textContent = `${fmt(h)}:${fmt(m)}:${fmt(s)}`;

    // Reached 12:00:00
    if (h === 12 && m === 0 && s === 0) {
      clearInterval(tick);
      setTimeout(() => {
        clockWrap.style.animation = 'fadeInAnim 0.5s reverse forwards';
        setTimeout(() => {
          clockWrap.style.display = 'none';
          midMsg.style.display = 'block';
          // After 2s go to scene 2
          setTimeout(() => showScene('scene-2'), 2200);
        }, 500);
      }, 800);
    }
  }, 1000);
}

/* ================================================================
   SCENE 2 – SPECIAL MESSAGE
================================================================ */
document.getElementById('btn-yes').addEventListener('click', () => {
  showScene('scene-3');
  startScene3();
});
document.getElementById('btn-no').addEventListener('click', () => {
  showScene('scene-no-response');
});

document.getElementById('btn-no-yes').addEventListener('click', () => {
  showScene('scene-3');
  startScene3();
});

function resetScene1() {
  const clockWrap = document.getElementById('clock-wrap');
  const midMsg = document.getElementById('midnight-msg');
  clockWrap.style.display = '';
  clockWrap.style.animation = '';
  midMsg.style.display = 'none';
  document.getElementById('clock-display').textContent = '11:59:45';
}

/* ================================================================
   SCENE 3 – LIGHTS ON / MUSIC
================================================================ */
let scene3Done = { lights: false, music: false };

function startScene3() {
  scene3Done = { lights: false, music: false };
  document.getElementById('btn-lights').classList.remove('btn-hidden');
  document.getElementById('btn-music').classList.add('btn-hidden');
  document.getElementById('btn-decorate').classList.add('btn-hidden');
}

function resetScene3() {
  const bar = document.getElementById('fairy-lights-bar');
  bar.style.display = 'none';
  bar.querySelectorAll('.fairy-bulb').forEach(b => b.remove());
  stopMusic();
}

document.getElementById('btn-lights').addEventListener('click', () => {
  spawnFairyLights();
  document.getElementById('btn-lights').classList.add('btn-hidden');
  setTimeout(() => {
    document.getElementById('btn-music').classList.remove('btn-hidden');
  }, 600);
});

document.getElementById('btn-music').addEventListener('click', () => {
  playMusic();
  document.getElementById('btn-music').classList.add('btn-hidden');
  setTimeout(() => {
    document.getElementById('btn-decorate').classList.remove('btn-hidden');
  }, 700);
});

document.getElementById('btn-decorate').addEventListener('click', () => {
  showScene('scene-4');
  startScene4();
});

function spawnFairyLights() {
  const bar = document.getElementById('fairy-lights-bar');
  bar.style.display = 'flex';
  const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ffb347', '#a78bfa', '#f472b6', '#34d399'];
  const count = Math.floor(window.innerWidth / 30);
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'fairy-bulb';
    b.style.color = colors[i % colors.length];
    b.style.background = colors[i % colors.length];
    b.style.setProperty('--dur', (0.8 + Math.random() * 1.6) + 's');
    b.style.animationDelay = (Math.random() * 1.5) + 's';
    bar.appendChild(b);
  }
}

/* ================================================================
   SCENE 4 – DECORATION
================================================================ */
let confettiInterval = null;
let balloonsLaunched = false;

function startScene4() {
  balloonsLaunched = false;
  document.getElementById('btn-balloons').classList.add('btn-hidden');
  document.getElementById('btn-cake-scene').classList.add('btn-hidden');

  // Drop banner
  const bannerWrap = document.getElementById('banner-wrap');
  bannerWrap.style.display = 'flex';

  // Start confetti
  spawnConfetti();

  setTimeout(() => {
    document.getElementById('btn-balloons').classList.remove('btn-hidden');
  }, 900);
}

function spawnConfetti() {
  if (confettiInterval) clearInterval(confettiInterval);
  const colors = ['#f59e0b', '#ef4444', '#a78bfa', '#3b82f6', '#10b981', '#f472b6', '#60a5fa', '#fbbf24'];
  const shapes = ['2px', '50%'];

  confettiInterval = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.borderRadius = shapes[Math.floor(Math.random() * 2)];
      p.style.setProperty('--fall-dur', (2.5 + Math.random() * 2) + 's');
      p.style.setProperty('--fall-delay', (Math.random() * 0.5) + 's');
      p.style.width = (6 + Math.random() * 8) + 'px';
      p.style.height = (6 + Math.random() * 8) + 'px';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 5000);
    }
  }, 120);
}

document.getElementById('btn-balloons').addEventListener('click', () => {
  if (balloonsLaunched) return;
  balloonsLaunched = true;
  launchBalloons();
  document.getElementById('btn-balloons').classList.add('btn-hidden');
  setTimeout(() => {
    document.getElementById('btn-cake-scene').classList.remove('btn-hidden');
  }, 2000);
});

function launchBalloons() {
  const colors = [
    ['#ff6b6b', '#ff4040'], ['#ffd93d', '#ffb300'], ['#6bcb77', '#3da853'],
    ['#4d96ff', '#1a6bff'], ['#ff6bff', '#cc00cc'], ['#a78bfa', '#7c3aed'],
    ['#f472b6', '#db2777'], ['#34d399', '#059669'], ['#fb923c', '#ea580c'],
    ['#e879f9', '#a21caf']
  ];
  const count = 14;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const b = document.createElement('div');
      b.className = 'balloon';
      const [c1, c2] = colors[i % colors.length];
      b.style.background = `radial-gradient(circle at 35% 35%, ${c1}, ${c2})`;
      b.style.left = (5 + Math.random() * 90) + 'vw';
      b.style.setProperty('--float-dur', (5 + Math.random() * 4) + 's');
      b.style.setProperty('--float-delay', '0s');
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 10000);
    }, i * 250);
  }
}

document.getElementById('btn-cake-scene').addEventListener('click', () => {
  if (confettiInterval) clearInterval(confettiInterval);
  const bannerWrap = document.getElementById('banner-wrap');
  if (bannerWrap) bannerWrap.style.display = 'none';
  showScene('scene-5');
  startScene5();
});

/* ================================================================
   SCENE 5 – CAKE ANIMATION
================================================================ */
function startScene5() {
  const steps = ['cake-candle-wrap', 'cake-flame', 'cake-cream-mid', 'cake-middle', 'cake-cream', 'cake-base'];
  // Reset
  steps.forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('visible'); el.style.display = ''; }
  });
  document.getElementById('cake-flame').classList.remove('out');
  document.getElementById('make-wish-text').classList.add('hidden');
  document.getElementById('btn-blow').classList.add('btn-hidden');

  // Animate step by step: base → cream → middle → cream-mid → candle → flame
  const order = ['cake-base', 'cake-cream', 'cake-middle', 'cake-cream-mid', 'cake-candle-wrap', 'cake-flame'];
  order.forEach((id, i) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.classList.add('visible');
      if (id === 'cake-flame') {
        // Show "Make a Wish" text after candle lights
        setTimeout(() => {
          document.getElementById('make-wish-text').classList.remove('hidden');
          document.getElementById('make-wish-text').classList.add('fade-in');
          setTimeout(() => {
            document.getElementById('btn-blow').classList.remove('btn-hidden');
          }, 1000);
        }, 600);
      }
    }, 700 + i * 700);
  });
}

document.getElementById('btn-blow').addEventListener('click', () => {
  const flame = document.getElementById('cake-flame');
  flame.classList.add('out');
  burstSparkles();
  document.getElementById('btn-blow').classList.add('btn-hidden');
  setTimeout(() => {
    showScene('scene-6', false);
    startScene6();
  }, 1800);
});

function burstSparkles() {
  const emojis = ['✨', '⭐', '💫', '🌟', '✦'];
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = (20 + Math.random() * 60) + 'vw';
    s.style.top = (20 + Math.random() * 60) + 'vh';
    s.style.animationDelay = (Math.random() * 0.6) + 's';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1400);
  }
}

/* ================================================================
   SCENE 6 – WISHES / GALAXY
================================================================ */
function startScene6() {
  cleanupAll(); // Clean up confetti/sparkles/floating texts from previous scenes
  startGalaxyCanvas();
  // spawnFloatingTexts(); // Removed as per request (no clutter)
  // spawnConfetti(); // Removed as per request
  // setInterval(burstSparkles, 3000); // Removed as per request
}

function startGalaxyCanvas() {
  const canvas = document.getElementById('galaxy-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = [];
  for (let i = 0; i < 250; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.5 + Math.random() * 2,
      speed: 0.1 + Math.random() * 0.3,
      alpha: Math.random()
    });
  }

  let angle = 0;
  function drawGalaxy() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Deep space gradient
    const grad = ctx.createRadialGradient(
      canvas.width / 2, canvas.height / 2, 0,
      canvas.width / 2, canvas.height / 2, canvas.width * 0.8
    );
    grad.addColorStop(0, '#1a0533');
    grad.addColorStop(0.5, '#0d0628');
    grad.addColorStop(1, '#03010a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Stars
    stars.forEach(star => {
      star.alpha += Math.sin(Date.now() * star.speed * 0.001) * 0.02;
      star.alpha = Math.max(0.1, Math.min(1, star.alpha));
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
      ctx.fill();
    });

    // Nebula glow
    angle += 0.003;
    const nebx = canvas.width / 2 + Math.sin(angle) * 60;
    const neby = canvas.height / 2 + Math.cos(angle * 0.7) * 40;
    const neb = ctx.createRadialGradient(nebx, neby, 0, nebx, neby, 220);
    neb.addColorStop(0, 'rgba(139,92,246,0.12)');
    neb.addColorStop(0.5, 'rgba(61,139,255,0.07)');
    neb.addColorStop(1, 'transparent');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    requestAnimationFrame(drawGalaxy);
  }
  drawGalaxy();
}

function spawnFloatingTexts() {
  const texts = ['Happy Birthday!', '🎉', '💙', 'Areeb!', '✨', '🎊', 'Wishes!', '🌟', '💫', '🎈'];
  const colors = ['#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#34d399'];

  texts.forEach((t, i) => {
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = t;
    el.style.left = (5 + Math.random() * 90) + 'vw';
    el.style.bottom = '-60px';
    el.style.color = colors[i % colors.length];
    el.style.setProperty('--ft-dur', (5 + Math.random() * 5) + 's');
    el.style.setProperty('--ft-delay', (i * 0.6) + 's');
    el.style.setProperty('--rot', (Math.random() * 30 - 15) + 'deg');
    el.style.textShadow = `0 0 10px ${colors[i % colors.length]}`;
    document.body.appendChild(el);
  });
}

/* ================================================================
   SCENE 7 – MEMORIES
================================================================ */
document.getElementById('btn-memories').addEventListener('click', () => {
  if (confettiInterval) clearInterval(confettiInterval);
  // Remove floating texts so they don't overlap the memories grid
  document.querySelectorAll('.float-text').forEach(el => el.remove());
  // Remove any lingering confetti
  document.querySelectorAll('.confetti-piece').forEach(el => el.remove());
  showScene('scene-7', true);
  startScene7();
});

function startScene7() {
  document.getElementById('replay-panel').classList.add('hidden');

  // After 6 seconds show replay prompt
  setTimeout(() => {
    const panel = document.getElementById('replay-panel');
    panel.classList.remove('hidden');
    panel.classList.add('fade-in');
  }, 6000);
}

document.getElementById('btn-replay-yes').addEventListener('click', () => {
  // full reset
  cleanupAll();
  resetScene1();
  resetScene3();
  const bannerWrap = document.getElementById('banner-wrap');
  bannerWrap.style.display = 'none';
  ['btn-balloons', 'btn-cake-scene', 'btn-decorate'].forEach(id =>
    document.getElementById(id).classList.add('btn-hidden')
  );
  showScene('scene-1');
  setTimeout(startScene1, 800);
});

document.getElementById('btn-replay-no').addEventListener('click', () => {
  cleanupAll();
  stopMusic();
  showScene('scene-final');
});

function cleanupAll() {
  if (confettiInterval) { clearInterval(confettiInterval); confettiInterval = null; }
  document.querySelectorAll('.confetti-piece, .balloon, .float-text, .sparkle')
    .forEach(el => el.remove());
}

/* ================================================================
   INIT
================================================================ */
window.addEventListener('DOMContentLoaded', () => {
  generateStars();
  startScene1();
});

function generateStars() {
  const container = document.querySelector('.stars-bg');
  const count = 180;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = 0.5 + Math.random() * 2.5;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = (Math.random() * 100) + '%';
    s.style.top = (Math.random() * 100) + '%';
    s.style.setProperty('--d', (1.5 + Math.random() * 4) + 's');
    s.style.setProperty('--min-o', (0.05 + Math.random() * 0.2).toFixed(2));
    s.style.setProperty('--max-o', (0.5 + Math.random() * 0.5).toFixed(2));
    s.style.animationDelay = (Math.random() * 4) + 's';
    container.appendChild(s);
  }
}
