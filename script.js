const canvas = document.getElementById("sakuraCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const petals = [];
const petalCount = 60;

// Tạo cánh hoa với góc xoay và hình dạng ngẫu nhiên
for (let i = 0; i < petalCount; i++) {
  petals.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 15 + 8,
    speedY: Math.random() * 2 + 1,
    speedX: Math.random() * 1 - 0.5,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 2 - 1,
    opacity: Math.random() * 0.8 + 0.2,
  });
}

function drawPetal(petal) {
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate((petal.rotation * Math.PI) / 180);

  const gradient = ctx.createLinearGradient(0, 0, petal.size, petal.size);
  gradient.addColorStop(0, `rgba(255, 182, 193, ${petal.opacity})`);
  gradient.addColorStop(1, `rgba(255, 240, 245, ${petal.opacity})`);
  ctx.fillStyle = gradient;

  ctx.beginPath();
  // Vẽ cánh hoa dạng giọt nước mềm mại
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(petal.size / 2, petal.size / 1.2, 0, petal.size);
  ctx.quadraticCurveTo(-petal.size / 2, petal.size / 1.2, 0, 0);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let petal of petals) {
    drawPetal(petal);
    petal.y += petal.speedY;
    petal.x += petal.speedX + Math.sin(petal.y / 50) * 0.5; // gió lượn
    petal.rotation += petal.rotationSpeed;

    if (petal.y > canvas.height + 20) {
      petal.y = -10;
      petal.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
