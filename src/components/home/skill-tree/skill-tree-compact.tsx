import { PathBadge } from "@/components/brand/path-badge";
import { LEVEL_ZERO, LEVELS } from "@/content/levels";
import { PATH_ORDER, PATHS, type PathKey } from "@/content/paths";
import { cn } from "@/lib/utils";

export const LINE = { p: "bg-path-p", t: "bg-path-t", m: "bg-path-m", b: "bg-path-b" } as const;
export const END = { p: "border-path-p", t: "border-path-t", m: "border-path-m", b: "border-path-b" } as const;
/** x of each thin line in the bundle (px from the content's left edge); 4px wide, 6px apart */
export const SLOT = { b: 2, m: 8, t: 14, p: 20 } as const;
/** from the outside of the first bend to the inside */
const BEND_ORDER: PathKey[] = ["p", "t", "m", "b"];

/** The hero's lines arrive down the right gutter, cross over and drop into LVL 0 on the left rail. */
export function Elbow() {
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-20 lg:hidden">
      {BEND_ORDER.map((key, j) => (
        <span key={key}>
          <span
            className="absolute top-0 left-1/2 border-r-4 border-b-4"
            style={{ right: 2 + j * 6, height: 44 - j * 6, borderColor: `var(--path-${key})`, borderBottomRightRadius: 26 - j * 6 }}
          />
          <span
            className="absolute right-1/2 bottom-0 border-t-4 border-l-4"
            style={{ left: `calc(var(--g) + ${SLOT[key]}px)`, top: 40 - j * 6, borderColor: `var(--path-${key})`, borderTopLeftRadius: 8 + j * 6 }}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Phone and tablet version of the skill tree (and its text equivalent on desktop). One continuous system:
 * the four lines come in from the hero, pass LVL 0 and run down the left rail; at each path its line widens
 * and carries the four levels, while the others run on beside it.
 */
export function SkillTreeCompact() {
  return (
    <div className="relative px-4 pb-20 [--g:16px] sm:px-14 sm:[--g:56px]">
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

        <div className="flex max-w-[560px] flex-col gap-12">
          {PATH_ORDER.map((key, index) => {
            const path = PATHS[key];
            return (
              <section key={key} aria-labelledby={`drum-${key}`} className="relative flex flex-col gap-5 pl-14">
                {PATH_ORDER.slice(index + 1).map((later) => (
                  <span key={later} aria-hidden className={cn("absolute -top-6 -bottom-6 w-1", LINE[later])} style={{ left: SLOT[later] }} />
                ))}
                {/* this path steps out of the bundle and widens */}
                <span aria-hidden className={cn("absolute -top-6 bottom-4 left-[17px] w-2.5 rounded-t-full", LINE[key])} />

                <header className="relative flex min-h-11 items-center">
                  <PathBadge path={key} className="absolute -left-14 size-11 text-[27px] ring-4 ring-ink" />
                  <div>
                    <h3 id={`drum-${key}`} className="font-display text-2xl leading-none font-black uppercase">
                      {path.name}
                    </h3>
                    <p className="mt-1 text-sm text-dim">{path.summary}</p>
                  </div>
                </header>
                <ol className="flex flex-col gap-4">
                  {path.stations.map((station, i) => (
                    <li key={station} className="relative flex min-h-10 items-center">
                      <span
                        aria-hidden
                        className={cn(
                          "absolute -left-[50px] grid size-8 place-items-center rounded-full border-[3px] pt-px font-display text-base leading-none font-black",
                          i === 3 ? cn("bg-white text-ink", END[key]) : "border-white bg-ink text-white",
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="flex flex-col gap-0.5">
                        <span className="font-display text-sm leading-none font-extrabold tracking-[0.06em] text-dim uppercase">
                          LVL&nbsp;{LEVELS[i].number} · {LEVELS[i].verb}
                        </span>
                        <span className="leading-snug font-semibold">{station}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
