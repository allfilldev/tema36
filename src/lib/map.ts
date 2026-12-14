/** Kurva kuadrat dari hub ke pelabuhan, melengkung ke atas (PRD 8.1). */
export function routePath([x0, y0]: [number, number], [x1, y1]: [number, number]): string {
  const dx = x1 - x0,
    dy = y1 - y0;
  const dist = Math.hypot(dx, dy);
  const mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2;
  let nx = -dy / dist,
    ny = dx / dist;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const off = 0.2 * dist;
  return `M${x0.toFixed(1)},${y0.toFixed(1)}Q${(mx + nx * off).toFixed(1)},${(my + ny * off).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`;
}
