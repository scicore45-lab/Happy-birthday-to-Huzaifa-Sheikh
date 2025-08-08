const fireworksCanvas = document.getElementById("fireworksCanvas");
const fCtx = fireworksCanvas.getContext("2d");
fireworksCanvas.width = window.innerWidth;
fireworksCanvas.height = window.innerHeight;

let fireworks = [];

function randomColor() {
  const colours = ['#ff3cac', '#784ba0', '#2b86c5', '#ffcb05', '#00f2ff'];
  return colours[Math.floor(Math.random() * colours.length)];
}

function createFirework() {
  const x = Math.random() * fireworksCanvas.width;
  const y = Math.random() * fireworksCanvas.height / 2;
  const particles = [];

  for (let i = 0; i < 50; i++) {
    particles.push({
      x: x,
      y: y,
      angle: Math.random() * 2 * Math.PI,
      speed: Math.random() * 4 + 1,
      radius: 2,
      alpha: 1,
      color: randomColor()
    });
  }

  fireworks.push(particles);
}

function drawFireworks() {
  fCtx.fillStyle = "rgba(0, 0, 0, 0.2)";
  fCtx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

  for (let i = 0; i < fireworks.length; i++) {
    const group = fireworks[i];
    for (let j = 0; j < group.length; j++) {
      const p = group[j];
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.alpha -= 0.01;

      fCtx.beginPath();
      fCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      fCtx.fillStyle = `rgba(${hexToRGB(p.color)}, ${p.alpha})`;
      fCtx.fill();
    }

    fireworks[i] = group.filter(p => p.alpha > 0);
  }

  fireworks = fireworks.filter(group => group.length > 0);
  requestAnimationFrame(drawFireworks);
}

function hexToRGB(hex) {
  const bigint = parseInt(hex.slice(1), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r},${g},${b}`;
}

setInterval(createFirework, 1200);
drawFireworks();
