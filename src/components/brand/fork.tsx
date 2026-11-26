import { cn } from "@/lib/utils";

/** top to bottom, and outermost to innermost around the bend */
const ORDER = ["b", "m", "t", "p"] as const;

interface ForkProps {
  /** the bundle turns up instead of down (the closing strip, where the lines come back in) */
  up?: boolean;
  className?: string;
}

/**
 * The four path lines as one bundle: they leave whatever sits to their left, run right and, on desktop, bend
 * onto the skill tree's bundle columns. Sized in the 1440 grid's units there, in em on small screens.
 */
export function Fork({ up, className }: ForkProps) {
  return (
    <span aria-hidden className={cn("fork", up && "fork-up", className)}>
      {ORDER.map((key, k) => (
        <span key={key} className="fork-line" style={{ "--k": k, "--fc": `var(--path-${key})` } as React.CSSProperties} />
      ))}
    </span>
  );
}
