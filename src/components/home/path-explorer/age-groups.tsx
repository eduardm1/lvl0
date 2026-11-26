import type { Path } from "@/content/paths";
import { cn } from "@/lib/utils";

interface AgeGroupsProps {
  path: Path;
  /** index of the age group the picked age falls into, if an age was picked */
  activeIndex: number | null;
}

/** Rail anchor: a zero-size point on the rail's centre line; everything on the rail is centred on it. */
const ANCHOR = "absolute size-0 left-[-28px] lg:left-[calc(-60*var(--u))]";
const CENTRED = "absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2";
const RESIZE = "transition-[font-size,height,padding] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * One row per age group. Numerals and group names are trimmed to their cap height, so the rail node sits on the
 * numeral's optical centre and the group name's cap-top lines up with the numeral's cap-top in every row.
 * Once an age is picked, the other rows fold to one compact line (at full contrast) and the match stays open.
 */
export function AgeGroups({ path, activeIndex }: AgeGroupsProps) {
  return (
    <ol className="relative flex flex-col">
      {path.groups.map((row, i) => {
        const active = i === activeIndex;
        const compact = activeIndex !== null && !active;
        return (
          <li
            key={row.ages}
            className={cn(
              "relative grid items-start lg:grid-cols-[calc(420*var(--u))_1fr]",
              RESIZE,
              compact
                ? "gap-y-4 py-5 lg:h-[calc(126*var(--u))] lg:py-[calc(24*var(--u))]"
                : "gap-y-6 py-8 lg:h-[calc(186*var(--u))] lg:py-[calc(40*var(--u))]",
            )}
          >
            <div
              className={cn(
                "cap-trim relative w-fit font-display font-black uppercase",
                RESIZE,
                row.selection
                  ? "text-[22px] leading-none tracking-[0.03em] whitespace-nowrap lg:text-[calc(26*var(--u))]"
                  : compact
                    ? "text-[34px] leading-none whitespace-nowrap lg:text-[calc(44*var(--u))]"
                    : "text-[84px] leading-none whitespace-nowrap lg:text-[calc(128*var(--u))]",
              )}
            >
              <span aria-hidden className={cn(ANCHOR, "top-1/2")}>
                <span
                  className={cn(
                    CENTRED,
                    "rounded-full transition-opacity",
                    active && "opacity-0",
                    row.selection
                      ? "size-[34px] border-[6px] border-(--c) bg-white transition-colors lg:size-[calc(60*var(--u))] lg:border-[calc(7*var(--u))]"
                      : "size-[30px] border-4 border-white bg-ink lg:size-[calc(52*var(--u))]",
                  )}
                />
                {/* the picked group: a filled dot with a halo (the hollow ring stays reserved for the selection stage) */}
                {active ? (
                  <span className={cn(CENTRED, "size-5 lg:size-[calc(34*var(--u))]")}>
                    <span className="token-dock block size-full rounded-full bg-(--c) shadow-[0_0_0_3px_#fff,0_0_0_6px_var(--c)] lg:shadow-[0_0_0_calc(5*var(--u))_#fff,0_0_0_calc(10*var(--u))_var(--c)]" />
                  </span>
                ) : null}
              </span>
              {row.selection ? (
                "Prin selecție"
              ) : (
                <>
                  {row.ages}
                  <small className={cn("ml-[0.12em] tracking-[0.02em]", compact ? "text-[0.5em]" : "text-[max(14px,0.3em)]")}>ani</small>
                </>
              )}
            </div>
            <div className="flex min-w-0 flex-col">
              <h3
                className={cn(
                  "cap-trim font-display leading-none font-black tracking-[0.01em] uppercase",
                  RESIZE,
                  compact ? "text-[24px] lg:text-[calc(30*var(--u))]" : "text-[34px] lg:text-[calc(44*var(--u))]",
                )}
              >
                <span key={path.key} className="roll-in" style={{ "--i": i } as React.CSSProperties}>
                  {row.group}
                </span>
              </h3>
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                  compact ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]",
                )}
              >
                <div className="overflow-hidden">
                  {row.tools ? (
                    <p key={path.key} className="swap-in pt-2.5 text-[17px] leading-snug font-semibold" style={{ "--i": i } as React.CSSProperties}>
                      {row.tools}
                    </p>
                  ) : null}
                </div>
              </div>
              <p key={path.key} className="swap-in max-w-[430px] pt-1.5 leading-normal text-pretty text-copy" style={{ "--i": i } as React.CSSProperties}>
                {row.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
