import { type PathKey } from "@/content/paths";
import { branchPath, TREE } from "@/lib/skill-tree-geometry";
import { TreeConnector } from "./tree-connector";

const DRAW_ORDER: PathKey[] = ["b", "m", "t", "p"];

/** The SVG layer of the skill tree: hairlines, connector, branches, level nodes and the LVL 0 capsule. */
export function TreeLines() {
  return (
    <svg viewBox={`0 0 ${TREE.width} ${TREE.height}`} className="absolute inset-0 size-full" focusable="false">
      {TREE.levelRows.map((y) => (
        <path key={y} d={`M56 ${y - 95}H1384`} stroke="var(--rule)" strokeWidth={1.5} data-at={y - 60} data-kind="fade" />
      ))}

      <TreeConnector />

      {DRAW_ORDER.map((key) => (
        <g key={key} data-path={key} className="transition-opacity duration-200">
          <path
            data-branch
            d={branchPath(key)}
            stroke={`var(--path-${key})`}
            strokeWidth={TREE.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {TREE.levelRows.map((y, level) => {
            const isTop = level === 3;
            return (
              <g key={y}>
                <g data-at={y - 10} data-kind="node">
                  <circle
                    cx={TREE.x[key]}
                    cy={y}
                    r={isTop ? 27 : 21}
                    fill={isTop ? "#fff" : "var(--ink)"}
                    stroke={isTop ? `var(--path-${key})` : "#fff"}
                    strokeWidth={isTop ? 7 : 4}
                  />
                  <text
                    x={TREE.x[key]}
                    y={y + (isTop ? 10 : 8)}
                    textAnchor="middle"
                    className="font-display font-black"
                    fontSize={isTop ? 30 : 23}
                    fill={isTop ? "var(--ink)" : "#fff"}
                  >
                    {level + 1}
                  </text>
                </g>
              </g>
            );
          })}
        </g>
      ))}

      {/* LVL 0 stop: a bar across the whole bundle, where "Alege" is attached */}
      <rect x={1084} y={44} width={128} height={20} rx={10} fill="#fff" stroke="var(--ink)" strokeWidth={4} data-at={40} data-kind="node" />
    </svg>
  );
}
