// utils/average.js

export function averageHistory(points) {

  if (points.length === 0) {
    return null;
  }

  let sumX = 0;
  let sumY = 0;

  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
  }

  return {
    x: sumX / points.length,
    y: sumY / points.length
  };
}