const projectDetails = {
  hygiea: {
    kicker: 'PREVENTIVE HEALTHCARE / IOT PROTOTYPE', title: 'HYGIEA',
    description: 'A smart toilet-seat prototype exploring how routine urine measurements could become a more accessible part of preventive health monitoring. The prototype combines a sensor chamber, fluid handling and an ESP32-based control system.',
    points: ['ESP32-based sensing and control architecture.', 'Explored TDS, turbidity, colour and temperature measurements.', 'Integrated pumps, valves and a data-profile concept.', 'Prototype work only — not a clinically validated diagnostic device.']
  },
  emission: {
    kicker: 'CLIMATE TECH / VENTURE CONCEPT', title: 'EMISSION ZERO',
    description: 'An urban air-purification concept built around microalgae photobioreactors. The idea explored a product that could combine biological CO₂ utilisation with a modular, serviceable hardware form factor.',
    points: ['Explored Chlorella vulgaris as the microalgae candidate.', 'Studied photobioreactor and culture-management concepts.', 'Considered a hardware-plus-culture-refill business model.', 'Concept-stage venture exploration; no verified impact claims.']
  },
  fifo: {
    kicker: 'DIGITAL DESIGN / VERILOG LEARNING PROJECT', title: 'RTL FIFO',
    description: 'A synchronous FIFO learning build focused on understanding RTL behaviour, queue control and verification. The design was exercised with a Verilog testbench and simulated using Icarus Verilog.',
    points: ['Practised read/write control and FIFO state behaviour.', 'Created a testbench to exercise expected output sequences.', 'Simulated with Icarus Verilog.', 'Reported simulation result: PASS — 15 output checks.']
  }
};

const dialog = document.querySelector('#project-dialog');
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  const item = projectDetails[button.dataset.open];
  if (!item) return;
  document.querySelector('#dialog-kicker').textContent = item.kicker;
  document.querySelector('#dialog-title').textContent = item.title;
  document.querySelector('#dialog-description').textContent = item.description;
  const list = document.querySelector('#dialog-points');
  list.replaceChildren(...item.points.map(point => { const li = document.createElement('li'); li.textContent = point; return li; }));
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Lightweight animated circuit traces. The animation is deliberately subtle and
// automatically pauses when the browser tab is hidden or reduced motion is requested.
const canvas = document.querySelector('#circuit-canvas');
const ctx = canvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let width = 0, height = 0, nodes = [], raf = 0;
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  nodes = Array.from({length: Math.min(34, Math.floor(width / 38))}, (_, i) => ({
    x: (i * 137.5 + 43) % width, y: (i * 89.3 + 37) % height,
    phase: Math.random() * Math.PI * 2, speed: .004 + Math.random() * .009
  }));
}
function drawCircuit() {
  ctx.clearRect(0, 0, width, height);
  nodes.forEach((n, i) => {
    n.phase += n.speed;
    const pulse = .25 + (Math.sin(n.phase) + 1) * .25;
    const next = nodes[(i + 1) % nodes.length];
    ctx.strokeStyle = `rgba(174, 213, 130, ${pulse * .18})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(next.x, n.y); ctx.lineTo(next.x, next.y); ctx.stroke();
    ctx.fillStyle = `rgba(198, 243, 107, ${pulse * .6})`;
    ctx.beginPath(); ctx.arc(n.x, n.y, 1.3 + pulse, 0, Math.PI * 2); ctx.fill();
  });
  if (!reduceMotion && !document.hidden) raf = requestAnimationFrame(drawCircuit);
}
resizeCanvas();
if (!reduceMotion) drawCircuit();
window.addEventListener('resize', () => { cancelAnimationFrame(raf); resizeCanvas(); if (!reduceMotion) drawCircuit(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) cancelAnimationFrame(raf);
  else if (!reduceMotion) drawCircuit();
});
