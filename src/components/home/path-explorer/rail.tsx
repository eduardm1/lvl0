"use client";

import { usePathSelection } from "@/components/home/path-selection";
import { PATH_HEX } from "@/content/paths";
import { cn } from "@/lib/utils";

/** A stretch of the selected path's line. On a path switch its colour crossfades; the line itself never breaks. */
export function Sweep({ className }: { className?: string }) {
  const { selected } = usePathSelection();
  return <span aria-hidden className={cn("transition-colors duration-300", className)} style={{ backgroundColor: PATH_HEX[selected] }} />;
}

/** A vertical stretch of the explorer's rail. It stays out until the skill tree's connector has arrived. */
export function Rail({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("rail absolute left-7 w-2 overflow-hidden lg:left-[calc(428*var(--u))] lg:w-[calc(24*var(--u))]", className)}
    >
      <Sweep className="absolute inset-0" />
    </span>
  );
}
