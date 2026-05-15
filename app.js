const box = document.getElementById("box");

const BOX_SIZE = 80;
const STEP = 10;

let posX = window.innerWidth / 2;
let posY = window.innerHeight / 2;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function applyPosition() {
  const half = BOX_SIZE / 2;
  posX = clamp(posX, half, window.innerWidth - half);
  posY = clamp(posY, half, window.innerHeight - half);
  box.style.left = posX - half + "px";
  box.style.top = posY - half + "px";
}

document.addEventListener("keydown", function (event) {
  const moves = {
    ArrowUp: [0, -STEP],
    ArrowDown: [0, +STEP],
    ArrowLeft: [-STEP, 0],
    ArrowRight: [+STEP, 0],
  };
  if (moves[event.key]) {
    event.preventDefault();
    const [dx, dy] = moves[event.key];
    posX += dx;
    posY += dy;
    applyPosition();
  }
});

document.addEventListener("click", function (event) {
  if (event.target === box) return;
  posX = event.clientX;
  posY = event.clientY;
  applyPosition();
});

window.addEventListener("resize", applyPosition);

applyPosition();
