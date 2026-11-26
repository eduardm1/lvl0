"use client";

import { useEffect, useRef } from "react";
import { CtaLink } from "./cta-link";

export const HERO_CTA_ID = "cta-hero";

/**
 * The questionnaire button as a compact pill in the bottom-right corner, shown once the hero CTA has scrolled
 * away. It steps aside whenever a [data-cta-zone] is on screen: the explorer, the founder block, the closing strip.
 */
export function StickyCta() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    const hero = document.getElementById(HERO_CTA_ID);
    if (!bar || !hero) return;

    const onScreen = new Set<Element>();
    let heroPassed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) heroPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        const show = heroPassed && onScreen.size === 0;
        bar.toggleAttribute("data-show", show);
        bar.inert = !show;
      },
      { rootMargin: "0px 0px 140px 0px" },
    );
    document.querySelectorAll("[data-cta-zone]").forEach((zone) => observer.observe(zone));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      inert
      className="fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 translate-y-3 opacity-0 transition-[translate,opacity] duration-300 data-show:translate-y-0 data-show:opacity-100 md:right-[max(1.5rem,calc((100vw-2000px)/2+3.5rem))] md:bottom-6"
    >
      <CtaLink size="compact" className="border-2 border-ink shadow-[0_0_0_2px_#fff]">
        <span className="md:hidden">Chestionarul</span>
        <span className="hidden md:inline">Completează chestionarul</span>
      </CtaLink>
    </div>
  );
}
