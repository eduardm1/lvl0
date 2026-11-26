import type { PathKey } from "@/content/paths";

type Point = [number, number];

/** The skill tree is drawn on a 1440-wide grid and scaled with container query units. */
export const TREE = {
  width: 1440,
  height: 1752,
  stroke: 24,
  /** x of each branch once it has split from the bundle */
  x: { p: 440, t: 690, m: 940, b: 1190 } satisfies Record<PathKey, number>,
  /** x of each line inside the bundle (top of the tree, continuing from the hero) */
  bundleX: { p: 1106, t: 1134, m: 1162, b: 1190 } satisfies Record<PathKey, number>,
  /** y where each line leaves the bundle; Business runs straight down */
  splitY: { p: 120, t: 132, m: 144, b: null } satisfies Record<PathKey, number | null>,
  /** y of the path badge (letter roundel + name) */
  headY: { b: 200, m: 430, t: 640, p: 850 } satisfies Record<PathKey, number>,
  levelRows: [1030, 1220, 1410, 1600] as const,
  capsule: { cx: 1148, cy: 54, width: 140, height: 52 },
  connectorRunY: 1696,
} as const;

export const TREE_END = TREE.levelRows[3];

/** Converts a value on the 1440 grid to container-width units. */
export function cq(value: number): string {
  return `${(value / TREE.width) * 100}cqw`;
}

/** Polyline with rounded corners, like a transit map bend. */
export function roundedPath(points: Point[], radius: number): string {
  const segments = points.slice(0, -1).map((point, i) => {
    const [x1, y1] = point;
    const [x2, y2] = points[i + 1];
    const length = Math.hypot(x2 - x1, y2 - y1);
    return { ux: (x2 - x1) / length, uy: (y2 - y1) / length, length };
  });

  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const p = segments[i - 1];
    const q = segments[i];
    const angle = Math.acos(Math.max(-1, Math.min(1, p.ux * q.ux + p.uy * q.uy)));
    if (angle < 0.01) continue;
    const t = Math.min(radius * Math.tan(angle / 2), p.length / 2, q.length / 2);
    const r = t / Math.tan(angle / 2);
    const sweep = p.ux * q.uy - p.uy * q.ux > 0 ? 1 : 0;
    const [cx, cy] = points[i];
    d += ` L${(cx - p.ux * t).toFixed(1)} ${(cy - p.uy * t).toFixed(1)}`;
    d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sweep} ${(cx + q.ux * t).toFixed(1)} ${(cy + q.uy * t).toFixed(1)}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx} ${ly}`;
}

export function branchPath(key: PathKey): string {
  const x = TREE.x[key];
  const x0 = TREE.bundleX[key];
  const splitY = TREE.splitY[key];
  // the lines arrive from the hero, where they leave the headline's LVL 0
  const startY = 0;
  if (splitY === null) return `M${x} ${startY} L${x} ${TREE_END}`;
  return roundedPath(
    [
      [x0, startY],
      [x0, splitY],
      [x, splitY + (x0 - x)],
      [x, TREE_END],
    ],
    80,
  );
}

/** The selected path leaves its LVL 4 node and drops into the path explorer rail. */
export function connectorPath(key: PathKey): string {
  const railX = TREE.x.p;
  if (key === "p") return `M${railX} ${TREE_END} L${railX} ${TREE.height}`;
  const x = TREE.x[key];
  return roundedPath(
    [
      [x, TREE_END],
      [x, TREE.connectorRunY],
      [railX, TREE.connectorRunY],
      [railX, TREE.height],
    ],
    40,
  );
}
