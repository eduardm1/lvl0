import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

/** "LVL" followed by a ring: the zero is the node every path starts from. */
export function Logo({ className }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="LVL 0"
      className={cn(
        "inline-flex items-center gap-[0.14em] font-display leading-[0.8] font-black tracking-[0.01em]",
        className,
      )}
    >
      LVL
      <span aria-hidden className="block size-[0.74em] rounded-full border-[0.165em] border-current" />
    </span>
  );
}
