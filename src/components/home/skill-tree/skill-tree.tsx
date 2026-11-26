import { TREE } from "@/lib/skill-tree-geometry";
import { SkillTreeCompact } from "./skill-tree-compact";
import { SkillTreeSwipe } from "./skill-tree-swipe";
import { TreeLabels } from "./tree-labels";
import { TreeLines } from "./tree-lines";
import { TreeReveal } from "./tree-reveal";

export function SkillTree() {
  return (
    <section id="drumuri" aria-label="Cele patru drumuri" className="scroll-mt-4 bg-ink text-white">
      {/* The drawn tree is decorative for assistive tech; the list below carries the same content. */}
      <div
        aria-hidden
        className="skill-tree tree-canvas relative mx-auto hidden max-w-[2000px] lg:block"
        style={{ aspectRatio: `${TREE.width} / ${TREE.height}` }}
      >
        <TreeLines />
        <TreeLabels />
        <TreeReveal />
      </div>
      <div className="mx-auto max-w-[2000px] lg:hidden">
        <SkillTreeSwipe />
      </div>
      {/* desktop: the same content as a plain list, for assistive tech only */}
      <div className="sr-only max-lg:hidden">
        <SkillTreeCompact />
      </div>
    </section>
  );
}
