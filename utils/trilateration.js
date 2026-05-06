// utils/trilateration.js

export function trilaterate3(A, B, C, dA, dB, dC) {
  const x1 = A.x, y1 = A.y;
  const x2 = B.x, y2 = B.y;
  const x3 = C.x, y3 = C.y;

  const A1 = 2 * (x2 - x1);
  const B1 = 2 * (y2 - y1);
  const C1 =
    dA * dA - dB * dB -
    x1 * x1 + x2 * x2 -
    y1 * y1 + y2 * y2;

  const A2 = 2 * (x3 - x1);
  const B2 = 2 * (y3 - y1);
  const C2 =
    dA * dA - dC * dC -
    x1 * x1 + x3 * x3 -
    y1 * y1 + y3 * y3;

  const determinant = A1 * B2 - A2 * B1;

  if (Math.abs(determinant) < 0.000001) {
    return null;
  }

  const x = (C1 * B2 - C2 * B1) / determinant;
  const y = (A1 * C2 - A2 * C1) / determinant;

  return { x, y };
}