"use client";

import { motion } from "motion/react";
import { PathBadge } from "@/components/brand/path-badge";
import { PATH_ORDER, PATHS } from "@/content/paths";
import { usePathSelection } from "@/components/home/path-selection";
import { cn } from "@/lib/utils";

export const PATH_PANEL_ID = "panou-drum";

const KEY_STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** The four paths as tabs: arrow keys move between them, the ink pill slides to the active one. */
export function PathSwitcher() {
  const { selected, select } = usePathSelection();

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const current = PATH_ORDER.indexOf(selected);
    let next = current;
    if (event.key in KEY_STEP) next = (current + KEY_STEP[event.key] + PATH_ORDER.length) % PATH_ORDER.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = PATH_ORDER.length - 1;
    else return;
    event.preventDefault();
    const key = PATH_ORDER[next];
    select(key);
    event.currentTarget.querySelector<HTMLElement>(`#tab-${key}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Alege drumul"
      onKeyDown={onKeyDown}
      className="relative z-10 grid w-full grid-cols-4 gap-1 rounded-[26px] border-[3px] border-ink bg-white p-1.5 sm:inline-flex sm:w-auto sm:self-start sm:rounded-full"
    >
      {PATH_ORDER.map((key) => {
        const active = key === selected;
        return (
          <button
            key={key}
            id={`tab-${key}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={PATH_PANEL_ID}
            tabIndex={active ? 0 : -1}
            onClick={() => select(key)}
            className={cn(
              "relative flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-[20px] px-0.5 py-2 text-[11px] font-semibold tracking-[-0.01em] sm:shrink-0 sm:flex-row sm:rounded-full transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-path-t sm:gap-3 sm:py-2 sm:pr-6 sm:pl-2 sm:text-[17px]",
              active ? "text-white" : "text-ink hover:bg-muted",
            )}
          >
            {active ? (
              <motion.span
                layoutId="path-pill"
                aria-hidden
                className="absolute inset-0 rounded-[20px] bg-ink sm:rounded-full"
                transition={{ type: "spring", stiffness: 480, damping: 38 }}
              />
            ) : null}
            <PathBadge path={key} className="relative size-9 text-[23px] sm:size-11 sm:text-[27px]" />
            <span className="relative">{PATHS[key].name}</span>
          </button>
        );
      })}
    </div>
  );
}
