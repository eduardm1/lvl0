"use client";

import { useState } from "react";
import type { Path } from "@/content/paths";
import { cn } from "@/lib/utils";
import { Sweep } from "./rail";

interface SessionTimelineProps {
  path: Path;
}

const NODE =
  "grid place-items-center rounded-full border-ink bg-white pt-px font-display leading-none font-black text-ink";

/**
 * The steps of one session, in order, as nodes on the path's own line. No durations: they are not decided yet.
 * Always visible; the line and the steps run in again only when the path changes.
 */
export function SessionTimeline({ path }: SessionTimelineProps) {
  const [shownPath, setShownPath] = useState(path.key);
  const [switched, setSwitched] = useState(false);
  if (shownPath !== path.key) {
    setShownPath(path.key);
    setSwitched(true);
  }

  return (
    <figure
      data-play={switched ? "" : undefined}
      aria-label={`Pașii unui ${path.format === "Atelier" ? "atelier" : "antrenament"} pe drumul ${path.name}`}
      className="session min-w-0"
      style={{ "--track-delay": "0s" } as React.CSSProperties}
    >
      {/* Desktop: the rail bends into a horizontal track; every step is a node on it. */}
      <div className="relative hidden lg:block">
        <span
          aria-hidden
          className="track-fill absolute top-0 right-0 left-0 h-[calc(24*var(--u))] overflow-hidden rounded-r-[calc(12*var(--u))] rounded-bl-[calc(24*var(--u))]"
        >
          <Sweep className="absolute inset-0" />
        </span>
        <ol key={path.key} className="relative grid grid-rows-[auto_auto] gap-y-2 pl-[calc(40*var(--u))]" style={{ gridTemplateColumns: `repeat(${path.session.length}, minmax(0, 1fr))` }}>
          {path.session.map((segment, i) => (
            <li
              key={segment.label}
              style={{ "--i": i } as React.CSSProperties}
              className="phase relative row-span-2 grid grid-rows-subgrid pt-[calc(58*var(--u))] pr-[calc(24*var(--u))]"
            >
              <span
                aria-hidden
                className={cn(
                  NODE,
                  "absolute top-[calc(12*var(--u))] left-0 size-[calc(44*var(--u))] -translate-y-1/2 border-[calc(5*var(--u))] text-[calc(22*var(--u))]",
                )}
              >
                {i + 1}
              </span>
              <b className="font-display text-[calc(26*var(--u))] leading-[1.05] font-black tracking-[0.01em] text-balance uppercase">
                {segment.label}
              </b>
              <p className="text-[15px] leading-[1.45] text-pretty text-copy">{segment.note}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Phone and tablet: the rail keeps running down; the steps hang on it. */}
      <ol key={`${path.key}-vertical`} className="flex flex-col gap-7 lg:hidden">
        {path.session.map((segment, i) => (
          <li key={segment.label} style={{ "--i": i } as React.CSSProperties} className="phase rise relative flex flex-col gap-1.5">
            <span aria-hidden className="absolute top-3 left-[-28px] size-0">
              <span className={cn(NODE, "absolute top-0 left-0 size-[34px] -translate-x-1/2 -translate-y-1/2 border-4 text-[17px]")}>
                {i + 1}
              </span>
            </span>
            <b className="font-display text-2xl leading-none font-black tracking-[0.01em] uppercase">{segment.label}</b>
            <p className="text-[15.5px] leading-[1.45] text-pretty text-copy">{segment.note}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
