import Image from "next/image";
import { CtaLink } from "@/components/site/cta-link";
import { SiteHeader } from "@/components/site/site-header";
import { HERO_CTA_ID } from "@/components/site/sticky-cta";
import { REASSURANCE_HERO } from "@/content/levels";
import { Commitments } from "@/components/home/commitments";
import { Fork } from "@/components/brand/fork";

/**
 * Runs before hydration. Always starts the page at the top (no scroll restoration, no leftover section hash; a path
 * hash like #t is kept), then holds the load choreography until fonts and photo are ready (600ms at most).
 */
const READY_SCRIPT =
  "(function(){var d=document.documentElement;try{history.scrollRestoration='manual';if(location.hash&&!/^#[ptmb]$/i.test(location.hash))history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0)})}catch(e){}if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js');var done=function(){d.classList.add('hero-ready')};var t=setTimeout(done,600);var go=function(){var img=document.querySelector('.hero-photo img');var h=document.querySelector('.hero-stage h1');Promise.all([document.fonts&&h?document.fonts.load('900 80px '+getComputedStyle(h).fontFamily,'C\u0102\u0218').catch(function(){}):0,img&&img.decode?img.decode().catch(function(){}):0]).then(function(){clearTimeout(t);done()})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();setTimeout(function(){d.classList.add('tree-fallback')},4000)})();";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * The skill tree begins here: the headline ends in the LVL 0 capsule, and the four lines leave it,
 * bend onto the tree's columns and run down into the next section.
 */
export function Hero() {
  return (
    <section className="hero-stage relative overflow-hidden bg-ink text-white">
      {/* First thing in the hero, so nothing animates before the hold is in place. */}
      <script dangerouslySetInnerHTML={{ __html: READY_SCRIPT }} />
      <div className="absolute inset-x-0 top-0 z-20 mx-auto max-w-[2000px]">
        <SiteHeader />
      </div>

      <div className="tree-canvas relative mx-auto max-w-[2000px]">
        {/* The photo sits on the lines and runs to the grid's right edge: the bend turns down under it. */}
        <div className="hero-photo absolute top-[calc(128*var(--u))] right-[calc(56*var(--u))] left-[calc(720*var(--u))] hidden h-[calc(252*var(--u))] overflow-hidden bg-black lg:block">
          <Image
            src="/images/antrenament.jpg"
            alt="Doi copii la antrenament, fiecare la calculatorul lui"
            fill
            priority
            sizes="(min-width: 1024px) 920px, 1px"
            className="object-cover object-[30%_34%] brightness-[1.03] contrast-[1.07] saturate-[0.8]"
          />
        </div>

        <div className="relative flex flex-col gap-8 px-4 pt-[100px] pb-14 sm:px-14 lg:gap-[calc(36*var(--u))] lg:px-[calc(56*var(--u))] lg:pt-[calc(116*var(--u))] lg:pb-[calc(96*var(--u))]">
          <h1 className="hero-line font-display text-[clamp(2.6rem,12.5vw,4.6rem)] leading-[1.1] font-black uppercase lg:text-[calc(120*var(--u))]">
            <span className="block">Orice pro</span>{" "}
            <span className="block">a început</span>{" "}
            <span className="flex items-center gap-[0.16em] lg:w-[calc(1146*var(--u))]">
              <span className="whitespace-nowrap">de la</span>{" "}
              <span className="hero-capsule relative z-[1] inline-flex h-[1.26em] shrink-0 items-center rounded-full bg-white px-[0.34em] pt-[0.06em] text-[0.73em] leading-none whitespace-nowrap text-ink">
                LVL&nbsp;0
              </span>
              <span className="sr-only">.</span>
              <Fork className="hero-fork" />
            </span>
          </h1>

          <div className="relative pr-7 lg:pr-0">
            {/* one ask, one call to action */}
            <div className="flex flex-col gap-7 lg:w-[calc(700*var(--u))]">
              <div className="hero-in flex flex-col gap-4" style={step(0)}>
                <p className="text-[22px] leading-[1.3] font-semibold tracking-[-0.015em] text-pretty lg:text-[calc(26*var(--u))]">
                  Construim LVL&nbsp;0 chiar acum și avem nevoie de ajutorul tău: câteva răspunsuri de la părinți.
                </p>
                <p className="max-w-[640px] text-[17px] leading-normal text-pretty text-[#e4e5e8] lg:text-[18px]">
                  O academie de esports în Iași, pentru copii de 7–17&nbsp;ani. Programul, formatul și prețul le stabilim din
                  răspunsurile părinților.
                </p>
              </div>
              <div className="hero-in flex flex-col gap-3" style={step(1)}>
                <div className="flex flex-wrap items-center gap-x-[26px] gap-y-4">
                  <CtaLink id={HERO_CTA_ID} data-cta-zone />
                  <a href="#drumuri" className="border-b-2 border-white pb-0.5 font-semibold whitespace-nowrap">
                    Vezi cele patru drumuri <span aria-hidden>↓</span>
                  </a>
                </div>
                <p className="text-sm leading-normal text-dim">{REASSURANCE_HERO}</p>
              </div>
            </div>
            {/* inside the bend, as stops on the inner line: what is promised from day one */}
            <div className="hero-in mt-12 lg:absolute lg:top-0 lg:right-[calc(290*var(--u))] lg:mt-0 lg:w-[calc(300*var(--u))]" style={step(2)}>
              <Commitments />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
