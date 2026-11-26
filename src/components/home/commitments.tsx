import { TRUST_HEADING, TRUST_POINTS } from "@/content/levels";

/**
 * What the academy commits to at opening, set as four interchange stops across the whole bundle in the hero's
 * bend (they hold on every path): a stop bar over all four lines, the promise in the display face, one line under it.
 */
export function Commitments() {
  return (
    <section aria-labelledby="angajamente" className="border-t-2 border-rule pt-6 lg:border-t-0 lg:pt-0">
      <h2
        id="angajamente"
        className="mb-6 pr-3 text-right font-display text-base leading-none font-extrabold tracking-[0.12em] uppercase lg:mb-[calc(22*var(--u))] lg:pr-[calc(22*var(--u))] lg:text-right lg:text-[calc(15*var(--u))]"
      >
        {TRUST_HEADING}
      </h2>
      <ol className="grid gap-y-5 lg:gap-y-[calc(20*var(--u))]">
        {TRUST_POINTS.map((point) => (
          <li key={point.title} className="relative pr-3 text-right lg:pr-[calc(22*var(--u))]">
            <span
              aria-hidden
              className="absolute top-[3px] right-[-46px] box-content h-2 w-[34px] rounded-l-full border-2 border-ink bg-white sm:right-[-86px] lg:rounded-full lg:absolute lg:top-[calc(3*var(--u))] lg:right-[calc(-117*var(--u))] lg:box-content lg:h-[calc(10*var(--u))] lg:w-[calc(128*var(--u))] lg:border-[calc(3*var(--u))] lg:border-ink"
            />
            <div>
              <b className="block font-display text-[22px] leading-none font-black tracking-[0.02em] uppercase lg:text-[calc(23*var(--u))] lg:whitespace-nowrap">
                {point.title}
              </b>
              <span className="mt-1 block text-sm leading-snug whitespace-nowrap text-dim">{point.body}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
