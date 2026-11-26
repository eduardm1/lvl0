import { WORRIES, WORRIES_HEADING } from "@/content/levels";

/** Two worries parents raise, answered only with what is already decided. */
export function Worries() {
  return (
    <section aria-labelledby="griji" className="bg-white text-ink">
      <div className="tree-canvas mx-auto max-w-[2000px]">
        <div className="px-4 pb-20 sm:px-14 lg:px-[calc(56*var(--u))] lg:pb-[calc(110*var(--u))]">
          <div className="border-t-2 border-ink pt-8 lg:grid lg:grid-cols-[calc(372*var(--u))_1fr] lg:pt-10">
            <h2 id="griji" className="mb-6 text-[27px] leading-[1.2] font-semibold tracking-[-0.02em] lg:mb-0">
              {WORRIES_HEADING}
            </h2>
            <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {WORRIES.map((worry) => (
                <div key={worry.title}>
                  <dt className="mb-1.5 text-lg leading-tight font-bold">{worry.title}</dt>
                  <dd className="max-w-[460px] leading-normal text-pretty text-copy">{worry.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
