import { Fork } from "@/components/brand/fork";
import { Logo } from "@/components/brand/logo";
import { REASSURANCE_CLOSING } from "@/content/levels";
import { CtaLink } from "./cta-link";

/** Closes the loop that opened at LVL 0: the four lines come back down and run into the questionnaire button. */
export function ClosingCta() {
  return (
    <footer id="incheiere" data-cta-zone className="overflow-hidden bg-ink text-white">
      <div className="tree-canvas mx-auto max-w-[2000px]">
        <div className="px-4 pt-16 pb-12 sm:px-14 lg:px-[calc(56*var(--u))] lg:pt-[calc(96*var(--u))]">
          <div className="flex max-w-[900px] flex-col gap-4 pr-14 lg:pr-0">
            <p className="font-display text-[44px] leading-[1.1] font-black text-balance uppercase lg:text-7xl">
              <span className="block">Academia încă se construiește.</span>
              <span className="block">
                <span className="whitespace-nowrap">Spune-ne</span> cum ai vrea să arate.
              </span>
            </p>
            <p className="text-lg leading-normal text-[#e4e5e8] lg:text-xl">{REASSURANCE_CLOSING}</p>
          </div>
          <div className="mt-10 flex items-center lg:w-[calc(1146*var(--u))]">
            <CtaLink className="relative z-[1] shrink-0 lg:h-[calc(108*var(--u))] lg:px-[calc(34*var(--u))] lg:text-[calc(22*var(--u))]" />
            <Fork up className="fork-thick" />
          </div>
          <div className="mt-16 flex items-baseline gap-5 text-[15px] text-dim lg:mt-[84px]">
            <Logo className="text-[40px] text-white" />
            <span>Academie de esports · Iași</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
