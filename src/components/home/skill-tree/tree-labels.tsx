import { PathBadge } from "@/components/brand/path-badge";
import { LEVEL_ZERO, LEVELS } from "@/content/levels";
import { PATH_ORDER, PATHS } from "@/content/paths";
import { cq, TREE } from "@/lib/skill-tree-geometry";

/** Text layer of the skill tree, placed on the same 1440 grid as the SVG and scaled with it. */
export function TreeLabels() {
  return (
    <>
      <div className="absolute z-10" style={{ left: cq(56), top: cq(96), width: cq(560) }} data-at={80} data-kind="mask">
        <h2 className="font-display leading-[1.1] font-black uppercase" style={{ fontSize: cq(72) }}>
          Patru drumuri.
          <br />
          Cinci niveluri.
        </h2>
        <p className="leading-normal text-[#e4e5e8]" style={{ marginTop: cq(16), fontSize: cq(18), maxWidth: cq(410) }}>
          Fiecare copil pornește de la LVL&nbsp;0 și își alege un drum. Urcă pas cu pas, de la primele încercări
          până când îi ajută pe alții. Drumul se poate schimba.
        </p>
        <p className="leading-[1.4] font-semibold text-pretty" style={{ marginTop: cq(14), fontSize: cq(18), maxWidth: cq(410) }}>
          Pe drum învață să joace în echipă și să piardă fără supărare, cu un antrenor alături.
        </p>
      </div>

      <div className="absolute z-10 text-right" style={{ right: cq(378), top: cq(32), width: cq(250) }} data-at={60} data-kind="label">
        <em className="block font-display leading-none font-extrabold tracking-[0.02em] not-italic uppercase" style={{ fontSize: cq(27), marginBottom: cq(6) }}>
          {LEVEL_ZERO.verb}
        </em>
        <span className="block leading-[1.42] text-balance text-dim" style={{ fontSize: cq(14.5) }}>
          {LEVEL_ZERO.caption}
        </span>
      </div>

      {LEVELS.map((level, i) => (
        <div key={level.number} className="absolute z-10" style={{ left: cq(56), top: cq(TREE.levelRows[i] - 31), width: cq(350) }} data-at={TREE.levelRows[i] - 14} data-kind="label">
          <div className="flex items-baseline whitespace-nowrap">
            <b className="shrink-0 font-display leading-[0.9] font-black uppercase" style={{ fontSize: cq(56), width: cq(128) }}>
              LVL{" "}
              <span className="lvl-roll" style={{ "--n": level.number } as React.CSSProperties}>
                {Array.from({ length: level.number + 1 }, (_, digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            </b>
            <em className="font-display leading-none font-extrabold tracking-[0.03em] not-italic uppercase" style={{ fontSize: cq(25) }}>
              {level.verb}
            </em>
          </div>
          <span className="block leading-[1.4] whitespace-nowrap text-dim" style={{ fontSize: cq(14.5), marginTop: cq(8) }}>
            {level.caption}
          </span>
        </div>
      ))}

      {PATH_ORDER.map((key) => {
        const path = PATHS[key];
        const x = TREE.x[key];
        const headY = TREE.headY[key];
        return (
          <div key={key} data-path={key} className="transition-opacity duration-200">
            <PathBadge
              path={key}
              className="absolute z-10 border-ink box-content"
              data-at={headY - 20}
              data-kind="pop"
              style={{
                left: cq(x - 33),
                top: cq(headY - 33),
                width: cq(56),
                height: cq(56),
                fontSize: cq(34),
                borderWidth: cq(5),
              }}
            />
            <div className="absolute z-10" style={{ left: cq(x + 42), top: cq(headY - 30), width: cq(152) }} data-at={headY - 10} data-kind="label">
              <b className="block font-display leading-none font-black tracking-[0.01em] uppercase" style={{ fontSize: cq(27) }}>
                {path.name}
              </b>
              <span className="block leading-[1.4] text-dim" style={{ fontSize: cq(14), marginTop: cq(7) }}>
                {path.summary}
              </span>
            </div>
            {path.stations.map((station, level) => {
                            return (
                <div
                  key={station}
                  className="absolute z-10 leading-[1.28] font-semibold"
                  data-at={TREE.levelRows[level]}
                  data-kind="label"
                  style={{
                    left: cq(x + 42),
                    top: cq(TREE.levelRows[level] - 12),
                    width: cq(Math.min(176, 1384 - (x + 42))),
                    fontSize: cq(17),
                  }}
                >
                  {station}
                </div>
              );
            })}
          </div>
        );
      })}

    </>
  );
}
