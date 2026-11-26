"use client";

import { useRef, useState } from "react";
import { PathBadge } from "@/components/brand/path-badge";
import { usePathSelection } from "@/components/home/path-selection";
import { LEVEL_ZERO, LEVELS } from "@/content/levels";
import { PATH_ORDER, PATHS } from "@/content/paths";
import { cn } from "@/lib/utils";
import { Elbow, END, LINE, SLOT } from "./skill-tree-compact";

/**
 * The skill tree on phones and tablets: one path at a time. The four lines come in from the hero, pass LVL 0
 * and meet at an interchange; from there one line runs on through its four levels. Swipe, or tap a letter,
 * to change the path (the choice carries over to the groups below).
 */
export function SkillTreeSwipe() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { select } = usePathSelection();

  const show = (index: number) => {
    if (index === active) return;
    setActive(index);
    select(PATH_ORDER[index]);
  };
  const onScroll = () => {
    const element = track.current;
    const panel = element?.firstElementChild as HTMLElement | null;
    if (!element || !panel) return;
    const index = Math.round(element.scrollLeft / (panel.offsetWidth + 16));
    show(Math.max(0, Math.min(PATH_ORDER.length - 1, index)));
  };
  const go = (index: number) => {
    const element = track.current;
    const panel = element?.children[index] as HTMLElement | undefined;
    if (!element || !panel) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: panel.offsetLeft - parseFloat(getComputedStyle(element).paddingLeft), behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="relative px-4 pb-16 [--g:16px] sm:px-14 sm:[--g:56px]">
      <Elbow />
      <div className="flex flex-col gap-10 pt-20">
        <div className="relative z-[1] flex items-center gap-4">
          <span className="shrink-0 rounded-full border-[5px] border-ink bg-white px-5 py-1.5 font-display text-2xl font-black whitespace-nowrap text-ink">
            LVL&nbsp;0
          </span>
          <p className="text-sm leading-snug text-dim">
            <b className="font-display text-lg font-extrabold text-white uppercase">{LEVEL_ZERO.verb}. </b>
            {LEVEL_ZERO.caption}
          </p>
        </div>

        <div className="relative flex flex-col gap-4 pl-14">
          {PATH_ORDER.map((key) => (
            <span key={key} aria-hidden className={cn("absolute -top-16 -bottom-10 w-1", LINE[key])} style={{ left: SLOT[key] }} />
          ))}
          <h2 className="font-display text-[44px] leading-[1.1] font-black uppercase">
            Patru drumuri.
            <br />
            Cinci niveluri.
          </h2>
          <p className="max-w-[420px] text-[17px] leading-normal text-[#e4e5e8]">
            Fiecare copil pornește de la LVL&nbsp;0 și își alege un drum. Urcă pas cu pas, de la primele încercări până
            când îi ajută pe alții. Drumul se poate schimba.
          </p>
          <p className="max-w-[420px] text-[17px] leading-snug font-semibold">
            Pe drum învață să joace în echipă și să piardă fără supărare, cu un antrenor alături.
          </p>
        </div>

        <div className="relative">
          {/* interchange: the bundle stops here, one line runs on */}
          <span aria-hidden className="absolute -top-1.5 -left-0.5 z-[1] box-content h-2.5 w-[26px] rounded-full border-[3px] border-ink bg-white" />
          <span aria-hidden className={cn("absolute top-0 left-[17px] h-[84px] w-2.5 transition-colors duration-300", LINE[PATH_ORDER[active]])} />

          <div className="flex h-[84px] items-center gap-3 pl-14">
            <div role="group" aria-label="Alege drumul" className="flex gap-2">
              {PATH_ORDER.map((key, index) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={index === active}
                  aria-label={PATHS[key].name}
                  onClick={() => go(index)}
                  className={cn(
                    "grid size-11 cursor-pointer place-items-center rounded-full transition-[opacity,box-shadow] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white",
                    index === active ? "shadow-[0_0_0_3px_var(--ink),0_0_0_5px_#fff]" : "opacity-55",
                  )}
                >
                  <PathBadge path={key} className="size-9 text-[22px]" />
                </button>
              ))}
            </div>
            <span aria-hidden className="text-sm leading-tight text-dim">
              Glisează
              <br />
              sau alege
            </span>
          </div>

          <div
            ref={track}
            onScroll={onScroll}
            className="relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 pl-4 [scrollbar-width:none] sm:-mx-14 sm:scroll-pl-14 sm:pl-14"
          >
            {PATH_ORDER.map((key) => {
              const path = PATHS[key];
              return (
                <section key={key} aria-labelledby={`pista-${key}`} className="relative w-[calc(100%-40px)] max-w-[520px] shrink-0 snap-start pb-2 pl-14">
                  <span aria-hidden className={cn("m-draw absolute top-0 bottom-7 left-[17px] w-2.5", LINE[key])} />
                  <header className="relative flex min-h-11 items-center">
                    <PathBadge path={key} className="absolute -left-14 size-11 text-[27px] ring-4 ring-ink" />
                    <div>
                      <h3 id={`pista-${key}`} className="font-display text-[34px] leading-none font-black uppercase">
                        {path.name}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-snug text-dim">{path.summary}</p>
                    </div>
                  </header>
                  <ol className="mt-7 flex flex-col gap-6">
                    {path.stations.map((station, i) => (
                      <li key={station} className="relative flex min-h-11 flex-col justify-center gap-1">
                        <span
                          aria-hidden
                          className={cn(
                            "m-pop absolute top-1/2 -left-[52px] -mt-[18px] grid size-9 place-items-center rounded-full border-[3px] pt-px font-display text-lg leading-none font-black",
                            i === 3 ? cn("bg-white text-ink", END[key]) : "border-white bg-ink text-white",
                          )}
                        >
                          {i + 1}
                        </span>
                        <span className="font-display text-[15px] leading-none font-extrabold tracking-[0.06em] text-dim uppercase">
                          LVL&nbsp;{LEVELS[i].number} · {LEVELS[i].verb}
                        </span>
                        <span className="text-lg leading-snug font-semibold text-pretty">{station}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
            {/* trailing room so the last path can snap to the same start as the others and line up with the rail above */}
            <span aria-hidden className="w-[calc(100%_-_min(100%_-_40px,520px)_-_16px)] shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
