// utils/plotting.js

export function plotPoint(
  ctx,
  worldToCanvas,
  id,
  x,
  y,
  color = "red",
  radius = 5
) {

  const p = worldToCanvas(x, y);

  ctx.beginPath();
  ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);

  ctx.fillStyle = color;
  ctx.fill();

  if (id !== "") {

    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
      `${id} (${x.toFixed(2)}, ${y.toFixed(2)})`,
      p.x + 10,
      p.y
    );
  }
}

export function drawDistanceCircle(
  ctx,
  worldToCanvas,
  metersToPixels,
  anchor,
  distance
) {

  const p = worldToCanvas(anchor.x, anchor.y);

  ctx.beginPath();

  ctx.arc(
    p.x,
    p.y,
    metersToPixels(distance),
    0,
    Math.PI * 2
  );

  ctx.strokeStyle = "rgba(0,0,255,0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

// ===============================
// SNAP POSITION TO FIXED PATH
// (5,10) -> (32,10) -> (32,60)
// ===============================
export function snapToPath(x, y) {

  const pathSegments = [
    {
      start: { x: 5, y: 10 },
      end:   { x: 32, y: 10 }
    },
    {
      start: { x: 32, y: 10 },
      end:   { x: 32, y: 60 }
    }
  ];

  let closestPoint = null;
  let closestDistance = Infinity;

  for (const segment of pathSegments) {

    const snapped = closestPointOnSegment(
      { x, y },
      segment.start,
      segment.end
    );

    const d = distance(
      { x, y },
      snapped
    );

    if (d < closestDistance) {
      closestDistance = d;
      closestPoint = snapped;
    }
  }

  return closestPoint;
}

function closestPointOnSegment(point, start, end) {

  const dx = end.x - start.x;
  const dy = end.y - start.y;

  const lengthSquared = dx * dx + dy * dy;

  if (lengthSquared === 0) {
    return start;
  }

  let t =
    ((point.x - start.x) * dx +
     (point.y - start.y) * dy) /
    lengthSquared;

  t = Math.max(0, Math.min(1, t));

  return {
    x: start.x + t * dx,
    y: start.y + t * dy
  };
}

function distance(a, b) {

  return Math.sqrt(
    Math.pow(a.x - b.x, 2) +
    Math.pow(a.y - b.y, 2)
  );
}