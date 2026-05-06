// utils/path.js

export const fixedPathSegments = [
  {
    start: { x: 5, y: 10 },
    end:   { x: 32, y: 10 }
  },
  {
    start: { x: 32, y: 10 },
    end:   { x: 32, y: 60 }
  }
];

export function createFixedPath(step = 1) {
  const path = [];

  for (let x = 5; x <= 32; x += step) {
    path.push({ x, y: 10 });
  }

  for (let y = 11; y <= 60; y += step) {
    path.push({ x: 32, y });
  }

  return path;
}