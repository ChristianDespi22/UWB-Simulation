export class Anchor {

  constructor(id, x, y) {

    this.id = id;
    this.x = x;
    this.y = y;
  }

  draw(ctx, worldToCanvas) {

    const p = worldToCanvas(this.x, this.y);

    // Anchor body
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = "blue";
    ctx.fill();

    // Label
    ctx.fillStyle = "black";
    ctx.font = "14px Arial";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    ctx.fillText(
      `${this.id} (${this.x}, ${this.y})`,
      p.x + 10,
      p.y
    );
  }
}