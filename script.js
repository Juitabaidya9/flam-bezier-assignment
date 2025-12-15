const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


let centerX = canvas.width / 2;
let centerY = canvas.height / 2;


const p0 = {
  x: centerX - 300,
  y: centerY
};


const p1 = {
  x: centerX,
  y: centerY - 200,
  vx: 0,
  vy: 0
};


const p2 = {
  x: centerX + 300,
  y: centerY
};


let targetX = p1.x;
let targetY = p1.y;


function drawPoint(point, color) {
  ctx.beginPath();
  ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}


function drawCurve() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
  ctx.strokeStyle = "black";
  ctx.lineWidth = 3;
  ctx.stroke();

  drawPoint(p0, "red");
  drawPoint(p1, "blue");
  drawPoint(p2, "red");
}


function updatePhysics() {
  const strength = 0.05;
  const friction = 0.85;

  const ax = (targetX - p1.x) * strength;
  const ay = (targetY - p1.y) * strength;

  p1.vx += ax;
  p1.vy += ay;

  p1.vx *= friction;
  p1.vy *= friction;

  p1.x += p1.vx;
  p1.y += p1.vy;
}


canvas.addEventListener("mousemove", (event) => {
  targetX = event.clientX;
  targetY = event.clientY;
});


window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  centerX = canvas.width / 2;
  centerY = canvas.height / 2;

  p0.x = centerX - 300;
  p0.y = centerY;

  p2.x = centerX + 300;
  p2.y = centerY;
});


function animate() {
  updatePhysics();
  drawCurve();
  requestAnimationFrame(animate);
}


animate();
