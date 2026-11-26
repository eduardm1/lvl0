"use client";

import { useEffect, useRef } from "react";
import { TREE, TREE_END } from "@/lib/skill-tree-geometry";

/**
 * Scroll-linked reveal of the skill tree. Each branch is drawn (round-capped) down to a front that follows
 * the viewport; every [data-at] element is marked data-on once the front passes its y on the 1440 grid.
 * Without JS, or with reduced motion, nothing is hidden.
 */
export function TreeReveal() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>(".skill-tree");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const html = document.documentElement;
    const pending = Array.from(root.querySelectorAll<HTMLElement | SVGElement>("[data-at]"))
      .map((element) => ({ element, at: Number(element.dataset.at) }))
      .sort((a, b) => a.at - b.at);
    const branches = Array.from(root.querySelectorAll<SVGPathElement>("path[data-branch]")).map((path) => ({ path, total: 0 }));
    const end = TREE.height + 40;
    const ITEM_LAG = 170;
    let startAt = Infinity;
    let current = 0;
    let target = 0;
    let frame = 0;

    const draw = (y: number) => {
      for (const branch of branches) {
        if (branch.total === 0) branch.total = branch.path.getTotalLength();
        if (y >= TREE_END || branch.total === 0) {
          branch.path.style.strokeDasharray = "";
          branch.path.style.visibility = "";
          continue;
        }
        let low = 0;
        let high = branch.total;
        for (let i = 0; i < 16; i++) {
          const middle = (low + high) / 2;
          if (branch.path.getPointAtLength(middle).y < y) low = middle;
          else high = middle;
        }
        branch.path.style.visibility = high < 1 ? "hidden" : "";
        branch.path.style.strokeDasharray = `${high} ${branch.total + 100}`;
      }
    };

    root.dataset.motion = "";
    draw(0);
    // The explorer's rail waits for the connector, so it never pokes into the white section unattached.
    if (root.offsetWidth > 0) html.dataset.tree = "pending";

    const step = (now: number) => {
      frame = 0;
      const box = root.getBoundingClientRect();
      if (box.width > 0) {
        // The head runs just below the fold, so no frame shows a line ending in mid-air.
        const front = (window.innerHeight * 1.03 - box.top) / (box.width / TREE.width);
        target = Math.min(end, Math.max(target, front));
      }
      // The hero draws the lines down to this section first.
      if (startAt === Infinity && (html.classList.contains("hero-ready") || !html.classList.contains("js"))) {
        startAt = window.scrollY > 200 ? now : now + 1400;
      }
      if (now >= startAt) {
        current += (target - current) * 0.3;
        if (target - current < 0.5) current = target;
        draw(current);
        // Nodes and labels click in a little behind the head, where the reader is looking.
        while (pending.length > 0 && (pending[0].at <= current - ITEM_LAG || current >= end - 1)) pending.shift()?.element.setAttribute("data-on", "");
        if (current >= TREE_END + 60 && html.dataset.tree === "pending") html.dataset.tree = "done";
      }
      if (current < target || now < startAt) frame = requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame && current < end) frame = requestAnimationFrame(step);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
      delete root.dataset.motion;
      delete html.dataset.tree;
      draw(end);
      root.querySelectorAll("[data-on]").forEach((element) => element.removeAttribute("data-on"));
    };
  }, []);

  return <span ref={anchor} hidden />;
}
