const starCanvas = document.getElementById("starCanvas");
const ctx = starCanvas.getContext("2d");
starCanvas.width = window.innerWidth;
starCanvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    radius: Math.random() * 1.2,
    alpha: Math.random(),
    delta: Math.random() * 0.02
  });
}

function drawStars() {
  ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  for (let star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();

    star.alpha += star.delta;
    if (star.alpha <= 0 || star.alpha >= 1) {
      star.delta *= -1;
    }
  }
  requestAnimationFrame(drawStars);
}

drawStars();
