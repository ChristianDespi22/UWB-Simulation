import { drawGrid } from "./utils/grid.js";
import { Anchor } from "./classes/Anchor.js";
import { trilaterate3 } from "./utils/trilateration.js";
import { averageHistory } from "./utils/average.js";
import { plotPoint, drawDistanceCircle, snapToPath } from "./utils/plotting.js";
import { createFixedPath } from "./utils/path.js";
import { generateMeasurements } from "./utils/simulation.js";

const canvas = document.getElementById("map");
const ctx = canvas.getContext("2d");
const nextBtn = document.getElementById("nextBtn");
const info = document.getElementById("info");

const WORLD_SIZE = 65;
const MARGIN = 40;
const DRAW_SIZE = canvas.width - MARGIN * 2;
const SCALE = DRAW_SIZE / WORLD_SIZE;

function worldToCanvas(x, y) {
  return {
    x: MARGIN + x * SCALE,
    y: MARGIN + DRAW_SIZE - y * SCALE
  };
}

function metersToPixels(meters) {
  return meters * SCALE;
}

const anchor_list = {
  A1: { x: 5,  y: 5  },
  A2: { x: 32, y: 5  },
  A3: { x: 32, y: 60 }
};

const anchors = {};

for (const id in anchor_list) {
  const a = anchor_list[id];
  anchors[id] = new Anchor(id, a.x, a.y);
}

const path = createFixedPath(2);

const measurements = generateMeasurements(
  anchors,
  path,
  3
);

let index = 0;
const history = [];

function renderMeasurement() {
  drawGrid(ctx, canvas, worldToCanvas, WORLD_SIZE, MARGIN, DRAW_SIZE);

  for (const id in anchors) {
    anchors[id].draw(ctx, worldToCanvas);
  }

  const m = measurements[index];
  const d = m.distances;

  if (!d.A1 || !d.A2 || !d.A3 || d.A1 <= 0 || d.A2 <= 0 || d.A3 <= 0) {
    info.innerText = `Measurement ${index + 1}: Need A1, A2, and A3 for normal trilateration`;
    return;
  }

  drawDistanceCircle(ctx, worldToCanvas, metersToPixels, anchors.A1, d.A1);
  drawDistanceCircle(ctx, worldToCanvas, metersToPixels, anchors.A2, d.A2);
  drawDistanceCircle(ctx, worldToCanvas, metersToPixels, anchors.A3, d.A3);

  const result = trilaterate3(
    anchors.A1,
    anchors.A2,
    anchors.A3,
    d.A1,
    d.A2,
    d.A3
  );

  if (!result) {
    info.innerText = `Measurement ${index + 1}: Trilateration failed`;
    return;
  }

  const snapped = snapToPath(result.x, result.y);

  history.push(result);

  const recent = history.slice(-3);
  const avg = averageHistory(recent);

  for (const p of history) {
    plotPoint(ctx, worldToCanvas, "", p.x, p.y, "orange");
  }

  plotPoint(ctx, worldToCanvas, "TRUE TAG", m.true.x, m.true.y, "blue");
  plotPoint(ctx, worldToCanvas, "EST TAG", result.x, result.y, "red");
  plotPoint(ctx, worldToCanvas, "SNAPPED TAG", snapped.x, snapped.y, "purple");

  if (avg) {
    plotPoint(ctx, worldToCanvas, "AVG TAG", avg.x, avg.y, "green");
  }

  info.innerText =
    `Measurement ${index + 1}/${measurements.length} | ` +
    `TRUE: (${m.true.x.toFixed(2)}, ${m.true.y.toFixed(2)}) | ` +
    `EST: (${result.x.toFixed(2)}, ${result.y.toFixed(2)}) | ` +
    `SNAP: (${snapped.x.toFixed(2)}, ${snapped.y.toFixed(2)}) | ` +
    `AVG: (${avg.x.toFixed(2)}, ${avg.y.toFixed(2)})`;
}

nextBtn.addEventListener("click", () => {
  index++;

  if (index >= measurements.length) {
    index = 0;
  }

  renderMeasurement();
});

renderMeasurement();