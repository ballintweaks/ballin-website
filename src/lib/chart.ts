export interface ChartPoint {
  x: number;
  y: number;
}

export function smoothPath(points: ChartPoint[]) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x},${points[0].y}`;

  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.x + curr.x) / 2;
    const midY = (prev.y + curr.y) / 2;
    d += ` Q ${prev.x},${prev.y} ${midX},${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x},${last.y}`;
  return d;
}

export function valuesToPoints(values: number[], width: number, height: number, min: number, max: number, padding = 10): ChartPoint[] {
  const range = max - min || 1;
  return values.map((value, index) => {
    const x = values.length === 1 ? width : (index / (values.length - 1)) * width;
    const clamped = Math.min(Math.max(value, min), max);
    const y = height - padding - ((clamped - min) / range) * (height - padding * 2);
    return { x, y };
  });
}

export function nextValue(prev: number, min: number, max: number, maxDelta: number) {
  const delta = (Math.random() - 0.5) * 2 * maxDelta;
  return Math.min(Math.max(prev + delta, min), max);
}
