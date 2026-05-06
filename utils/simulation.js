// utils/simulation.js

function distance(a, b) {
  return Math.sqrt(
    Math.pow(a.x - b.x, 2) +
    Math.pow(a.y - b.y, 2)
  );
}

function noise(range = 0.4) {
  return (Math.random() * 2 - 1) * range;
}

export function generateMeasurements(
  anchors,
  path,
  noiseRange = 0.4
) {

  return path.map(tag => {

    const distances = {};

    for (const id in anchors) {

      distances[id] =
        distance(anchors[id], tag) +
        noise(noiseRange);
    }

    return {
      true: tag,
      distances: distances
    };
  });
}