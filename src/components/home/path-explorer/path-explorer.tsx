"use client";

import { AGE_QUESTION, AgePicker } from "@/components/home/age-picker";
import { usePathSelection } from "@/components/home/path-selection";
import { QuestionnaireTextLink } from "@/components/site/questionnaire-text-link";
import { ageGroupIndex, PATHS } from "@/content/paths";
import { AgeGroups } from "./age-groups";
import { PATH_PANEL_ID, PathSwitcher } from "./path-switcher";
import { Rail } from "./rail";
import { SessionTimeline } from "./session-timeline";

const SIDE = "flex flex-col gap-3 pb-8 lg:absolute lg:left-[calc(56*var(--u))] lg:w-[calc(336*var(--u))] lg:pb-0";
/** Parent-facing sub-headings are sentence case; condensed caps are kept for the system's own labels. */
const SUBHEAD = "text-[27px] leading-[1.2] font-semibold tracking-[-0.02em] text-balance";
/** Every path detailed the same way: its age groups and the steps of one session. */
export function PathExplorer() {
  const { selected, age, setAge } = usePathSelection();
  const path = PATHS[selected];
  const groupIndex = age === null ? null : ageGroupIndex(age);

  return (
    <section
      id="grupe"
      data-cta-zone
      aria-labelledby="grupe-titlu"
      className="scroll-mt-4 bg-white text-ink"
      style={{ "--c": `var(--path-${selected})` } as React.CSSProperties}
    >
      <h2 id="grupe-titlu" className="sr-only">
        Grupe de vârstă și antrenamente, pe fiecare drum
      </h2>
      <div className="tree-canvas relative mx-auto max-w-[2000px]">
        <div className="relative">
          {/* One piece from the tree down to the session track: no joints to show a seam. */}
          <Rail className="-top-0.5 -bottom-2 lg:bottom-[calc(-120*var(--u))] lg:rounded-bl-[calc(24*var(--u))]" />

          <div className="relative flex flex-col gap-7 pt-10 pr-4 pl-[60px] sm:pr-14 lg:pt-[calc(64*var(--u))] lg:pr-[calc(56*var(--u))] lg:pl-[calc(500*var(--u))]">
            <div className="flex flex-col gap-3">
              {/* phones: the rail plugs into the switcher at a stop */}
              <span aria-hidden className="absolute top-[30px] left-8 size-5 -translate-x-1/2 rounded-full border-4 border-white bg-(--c) transition-colors duration-300 lg:hidden" />
              <div className="-ml-11 w-[calc(100%+2.75rem)] lg:ml-0 lg:w-auto">
                <PathSwitcher />
              </div>
              <p className="text-[15px] leading-snug text-muted-foreground">E o propunere. O schimbăm după ce aflăm ce vor părinții.</p>
            </div>
            <div id="varsta" className="flex scroll-mt-28 flex-col gap-3">
              <AgePicker name="varsta" tone="light" label={AGE_QUESTION} age={age} onChange={setAge} />
              <p aria-live="polite" className="min-h-[1.7em] text-[17px] leading-[1.7]">
                {age !== null && groupIndex !== null ? (
                  <>
                    <span key={`${age}-${path.key}`} className="swap-in mr-3 inline-block font-semibold">
                      La {age}&nbsp;ani, pe {path.name}: grupa {path.groups[groupIndex].group}.
                    </span>
                    <QuestionnaireTextLink className="whitespace-normal hover:border-(--c) sm:whitespace-nowrap">
                      Ți se potrivește? Spune-ne în chestionar <span aria-hidden>→</span>
                    </QuestionnaireTextLink>
                  </>
                ) : (
                  <span className="text-muted-foreground">Alege vârsta și vezi în ce grupă ar intra.</span>
                )}
              </p>
            </div>
          </div>

          <div
            id={PATH_PANEL_ID}
            role="tabpanel"
            aria-labelledby={`tab-${selected}`}
            className="relative pt-8 pr-4 pl-[60px] sm:pr-14 lg:pt-[calc(48*var(--u))] lg:pl-[calc(500*var(--u))]"
          >
            <div key={selected} className={`${SIDE} swap-in lg:top-[calc(72*var(--u))]`}>
              <i className="font-display text-[22px] leading-none font-black tracking-[0.03em] not-italic uppercase">{path.format}</i>
              <b className={SUBHEAD}>Grupele pe {path.name}, după vârstă</b>
              <span className="text-[15.5px] leading-normal text-pretty text-copy">{path.lead}</span>
            </div>
            <AgeGroups path={path} activeIndex={groupIndex} />
          </div>
        </div>

        <div className="relative pt-12 pr-4 pb-20 pl-[60px] sm:pr-14 lg:pt-[calc(96*var(--u))] lg:pb-[calc(110*var(--u))] lg:pl-[calc(428*var(--u))]">
          {/* Phones only: the rail keeps running down beside the steps (the piece above overlaps it). */}
          <Rail className="top-0 bottom-[92px] lg:hidden" />
          <span
            aria-hidden
            className="absolute bottom-20 left-8 size-6 -translate-x-1/2 rounded-full border-[5px] border-(--c) bg-white transition-colors duration-300 lg:hidden"
          />
          <div className={`${SIDE} lg:top-[calc(96*var(--u))]`}>
            <b className={SUBHEAD}>{path.format === "Atelier" ? "Cum arată un atelier" : "Cum arată un antrenament"}</b>
            <span className="text-[15.5px] leading-normal text-pretty text-copy">
              Cât durează, stabilim după chestionar. Ordinea pașilor rămâne.
            </span>
          </div>
          <SessionTimeline path={path} />
        </div>
      </div>
    </section>
  );
}
