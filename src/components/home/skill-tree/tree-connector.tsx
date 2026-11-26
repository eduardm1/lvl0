"use client";

import { AnimatePresence, motion } from "motion/react";
import { connectorPath, TREE, TREE_END } from "@/lib/skill-tree-geometry";
import { usePathSelection } from "@/components/home/path-selection";

/** The selected branch continues out of its LVL 4 node and into the path explorer below. Re-routes when the path changes. */
export function TreeConnector() {
  const { selected } = usePathSelection();
  return (
    <g data-at={TREE_END + 20} data-kind="wipe">
      <AnimatePresence initial={false}>
        <motion.path
          key={selected}
          d={connectorPath(selected)}
          stroke={`var(--path-${selected})`}
          strokeWidth={TREE.stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={{ pathLength: 1, opacity: 1, transition: { duration: 0.3, ease: [0.3, 0, 0.2, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: "linear" } }}
        />
      </AnimatePresence>
    </g>
  );
}
