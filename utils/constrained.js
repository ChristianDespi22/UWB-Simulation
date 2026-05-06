// utils/constrained.js

function distance(a, b) {
  return Math.sqrt(
    Math.pow(a.x - b.x, 2) +
    Math.pow(a.y - b.y, 2)
  );
}

export function constrainedTrilateration(
  anchors,
  visibleDistances,
  corridorPath
) {
  let bestPoint = null;
  let bestError = Infinity;
  let usedAnchors = 0;

  const testedPoints = [];

  for (const point of corridorPath) {
    let totalError = 0;
    let count = 0;

    for (const id in visibleDistances) {
      if (!anchors[id]) continue;

      const measured = visibleDistances[id];

      if (measured <= 0) continue;

      const predicted = distance(anchors[id], point);
      const error = Math.abs(predicted - measured);

      totalError += error;
      count++;
    }

    if (count === 0) continue;

    const averageError = totalError / count;

    testedPoints.push({
      x: point.x,
      y: point.y,
      error: averageError
    });

    if (averageError < bestError) {
      bestError = averageError;
      bestPoint = point;
      usedAnchors = count;
    }
  }

  if (!bestPoint) return null;

  return {
    x: bestPoint.x,
    y: bestPoint.y,
    error: bestError,
    usedAnchors,
    testedPoints
  };
}