import { Hero } from "@/components/home/hero/hero";
import { PathExplorer } from "@/components/home/path-explorer/path-explorer";
import { Founder } from "@/components/home/founder";
import { Worries } from "@/components/home/worries";
import { PathSelectionProvider } from "@/components/home/path-selection";
import { SkillTree } from "@/components/home/skill-tree/skill-tree";
import { ClosingCta } from "@/components/site/closing-cta";
import { StickyCta } from "@/components/site/sticky-cta";
import { StructuredData } from "@/components/site/structured-data";

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <StructuredData />
      <PathSelectionProvider>
        <Hero />
        <SkillTree />
        <PathExplorer />
        <Worries />
        <Founder />
        <ClosingCta />
        <StickyCta />
      </PathSelectionProvider>
    </div>
  );
}
