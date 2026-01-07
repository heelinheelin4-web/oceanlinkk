/* ===== CANVASES ===== */
const starsCanvas = document.getElementById("stars");
const sctx = starsCanvas.getContext("2d");

const ocean = document.getElementById("ocean");
const ctx = ocean.getContext("2d");

/* ===== RESIZE FUNCTION ===== */
function resizeCanvases() {
  starsCanvas.width = ocean.width = window.innerWidth;
  starsCanvas.height = ocean.height = window.innerHeight;
}
resizeCanvases();
window.addEventListener("resize", resizeCanvases);

/* ===== STARS ===== */
let stars = Array.from({ length: 120 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 1.2,
  opacity: Math.random()
}));

function drawStars() {
  sctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);

  stars.forEach(star => {
    sctx.beginPath();
    sctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    sctx.fillStyle = "rgba(255, 255, 255, " + star.opacity + ")";
    sctx.fill();

    // Twinkle effect
    star.opacity += (Math.random() - 0.5) * 0.02;
    if (star.opacity < 0) star.opacity = 0;
    if (star.opacity > 1) star.opacity = 1;
  });

  requestAnimationFrame(drawStars);
}
drawStars();

/* ===== OCEAN WAVES ===== */
let t = 0;

function drawWave(yOffset, amp, speed, color) {
  ctx.beginPath();
  ctx.moveTo(0, ocean.height);

  for (let x = 0; x <= ocean.width; x++) {
    const y = Math.sin(x * 0.01 + t * speed) * amp + yOffset;
    ctx.lineTo(x, y);
  }

  ctx.lineTo(ocean.width, ocean.height);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function animateOcean() {
  ctx.clearRect(0, 0, ocean.width, ocean.height);

  // Waves
  drawWave(ocean.height * 0.75, 20, 1, "rgba(0,80,120,0.7)");
  drawWave(ocean.height * 0.78, 30, 0.8, "rgba(0,100,150,0.6)");
  drawWave(ocean.height * 0.82, 40, 0.6, "rgba(0,120,180,0.5)");

  // Bottom gradient
  const gradient = ctx.createLinearGradient(0, ocean.height * 0.85, 0, ocean.height);
  gradient.addColorStop(0, "rgba(0,120,180,0)");
  gradient.addColorStop(0.5, "rgba(0,80,150,0.2)");
  gradient.addColorStop(1, "rgba(0,50,100,0.7)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, ocean.height * 0.85, ocean.width, ocean.height * 0.15);

  // Light line above bottom
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, ocean.height * 0.83);
  ctx.lineTo(ocean.width, ocean.height * 0.83);
  ctx.stroke();

  t += 0.02;
  requestAnimationFrame(animateOcean);
}
animateOcean();