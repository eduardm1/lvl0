import type { PathKey } from "@/content/paths";
import { PATHS } from "@/content/paths";
import { cn } from "@/lib/utils";

const BADGE_COLORS: Record<PathKey, string> = {
  p: "bg-path-p text-white",
  t: "bg-path-t text-white",
  m: "bg-path-m text-ink",
  b: "bg-path-b text-white",
};

interface PathBadgeProps extends Omit<React.ComponentProps<"span">, "children"> {
  path: PathKey;
}

export function PathBadge({ path, className, ...props }: PathBadgeProps) {
  return (
    <span
      aria-hidden
      {...props}
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full pt-[0.04em] font-display leading-none font-black",
        BADGE_COLORS[path],
        className,
      )}
    >
      {PATHS[path].letter}
    </span>
  );
}
