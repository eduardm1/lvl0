import Image from "next/image";
import { FOUNDER } from "@/content/founder";
import { LEVELS } from "@/content/levels";
import { PATH_ORDER } from "@/content/paths";
import { cq, TREE } from "@/lib/skill-tree-geometry";
import { cn } from "@/lib/utils";

const LINE = { p: "bg-path-p", t: "bg-path-t", m: "bg-path-m", b: "bg-path-b" } as const;

/**
 * Who is building LVL 0, set on the map as its LVL 4 stop ("Predă"): the four lines start here, at the
 * person who teaches, and run on into the closing call to action.
 */
export function Founder() {
  const predă = LEVELS[3];
  return (
    <section aria-labelledby="fondator" data-cta-zone className="bg-ink text-white">
      <div className="tree-canvas relative mx-auto max-w-[2000px]">
        {/* desktop: the bundle on the tree's columns, starting at the stop bar */}
        <div aria-hidden className="absolute inset-0 hidden lg:block">
          {PATH_ORDER.map((key) => (
            <span
              key={key}
              className={cn("absolute top-[calc(126*var(--u))] bottom-0", LINE[key])}
              style={{ left: cq(TREE.bundleX[key] - TREE.stroke / 2), width: cq(TREE.stroke) }}
            />
          ))}
          <span
            className="absolute top-[calc(116*var(--u))] box-content h-[calc(20*var(--u))] rounded-full border-[calc(4*var(--u))] border-ink bg-white"
            style={{ left: cq(1080), width: cq(128) }}
          />
        </div>
        {/* phones: thin lines down the right gutter, as in the hero */}
        <div aria-hidden className="absolute inset-0 lg:hidden">
          {PATH_ORDER.map((key, j) => (
            <span key={key} className={cn("absolute top-[78px] bottom-0 w-1", LINE[key])} style={{ right: 2 + j * 6 }} />
          ))}
          <span className="absolute top-[68px] right-0 box-content h-2.5 w-[34px] rounded-l-full border-[3px] border-ink bg-white" />
        </div>

        <div className="relative px-4 pt-16 pr-11 pb-16 sm:px-14 lg:px-[calc(56*var(--u))] lg:pt-[calc(104*var(--u))] lg:pb-[calc(104*var(--u))]">
          <p className="text-right font-display text-[26px] leading-none font-black tracking-[0.03em] uppercase lg:absolute lg:top-[calc(104*var(--u))] lg:right-[calc(378*var(--u))] lg:text-right lg:text-[calc(27*var(--u))]">
            LVL&nbsp;{predă.number} · {predă.verb}
          </p>
          <div className="mt-10 lg:mt-0 lg:w-[calc(880*var(--u))]">
            <h2 id="fondator" className="text-[34px] leading-[1.15] font-semibold tracking-[-0.025em] lg:text-[44px]">
              Cine construiește LVL&nbsp;0
            </h2>
            <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start">
              {FOUNDER.photo ? (
                <Image src={FOUNDER.photo} alt={FOUNDER.name || FOUNDER.role} width={176} height={220} className="h-[220px] w-[176px] shrink-0 object-cover" />
              ) : null}
              <div className="flex flex-col gap-5">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl leading-tight font-bold">
                  {FOUNDER.name ? <span>{FOUNDER.name}</span> : null}
                  <span className="text-base font-medium text-dim">{FOUNDER.role}</span>
                </p>
                <ul className="flex max-w-[640px] flex-col gap-3 text-lg leading-[1.45] text-pretty text-[#e4e5e8]">
                  {FOUNDER.facts.map((fact) => (
                    <li key={fact} className="flex gap-3.5">
                      <span aria-hidden className="mt-[11px] h-1.5 w-4 shrink-0 rounded-full bg-white" />
                      {fact}
                    </li>
                  ))}
                  {FOUNDER.extraExperience ? (
                    <li className="flex gap-3.5">
                      <span aria-hidden className="mt-[11px] h-1.5 w-4 shrink-0 rounded-full bg-white" />
                      {FOUNDER.extraExperience}
                    </li>
                  ) : null}
                </ul>
                {FOUNDER.email ? (
                  <a href={`mailto:${FOUNDER.email}`} className="self-start border-b-2 border-white pb-0.5 font-semibold">
                    {FOUNDER.email}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
