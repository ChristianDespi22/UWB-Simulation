// utils/grid.js
import { fixedPathSegments } from "./path.js";
export function drawGrid(
  ctx,
  canvas,
  worldToCanvas,
  WORLD_SIZE,
  MARGIN,
  DRAW_SIZE
) {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = "11px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // GRID LINES
  for (let i = 0; i <= WORLD_SIZE; i += 5) {

    const v1 = worldToCanvas(i, 0);
    const v2 = worldToCanvas(i, WORLD_SIZE);

    ctx.beginPath();
    ctx.moveTo(v1.x, v1.y);
    ctx.lineTo(v2.x, v2.y);
    ctx.strokeStyle = "#ddd";
    ctx.lineWidth = 1;
    ctx.stroke();

    const h1 = worldToCanvas(0, i);
    const h2 = worldToCanvas(WORLD_SIZE, i);

    ctx.beginPath();
    ctx.moveTo(h1.x, h1.y);
    ctx.lineTo(h2.x, h2.y);
    ctx.strokeStyle = "#ddd";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "black";
    ctx.fillText(i, v1.x, MARGIN + DRAW_SIZE + 15);
    ctx.fillText(i, MARGIN - 18, h1.y);
  }

  // ===============================
  // UPSIDE-DOWN T CORRIDOR
  // ===============================
  function drawCorridorRect(x, y, w, h) {
    const topLeft = worldToCanvas(x, y + h);
    const scale = DRAW_SIZE / WORLD_SIZE;

    ctx.fillStyle = "rgba(180,180,180,0.35)";
    ctx.fillRect(topLeft.x, topLeft.y, w * scale, h * scale);

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.strokeRect(topLeft.x, topLeft.y, w * scale, h * scale);
  }

  // bottom horizontal bar
  drawCorridorRect(5, 5, 55, 12);

  // center vertical stem
  drawCorridorRect(26, 17, 12, 43);

  // fixed center path: (5,10) -> (32,10) -> (32,60)
  ctx.beginPath();

for (let i = 0; i < fixedPathSegments.length; i++) {
  const segment = fixedPathSegments[i];

  const start = worldToCanvas(segment.start.x, segment.start.y);
  const end = worldToCanvas(segment.end.x, segment.end.y);

  if (i === 0) {
    ctx.moveTo(start.x, start.y);
  }

  ctx.lineTo(end.x, end.y);
}

  ctx.strokeStyle = "red";
  ctx.lineWidth = 3;
  ctx.stroke();

  // BORDER
  const topLeft = worldToCanvas(0, WORLD_SIZE);

  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
  ctx.strokeRect(topLeft.x, topLeft.y, DRAW_SIZE, DRAW_SIZE);

  // AXIS LABELS
  ctx.font = "14px Arial";
  ctx.fillStyle = "black";

  ctx.fillText("X meters", canvas.width / 2, canvas.height - 10);

  ctx.save();
  ctx.translate(15, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("Y meters", 0, 0);
  ctx.restore();
}