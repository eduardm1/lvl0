import { useId } from "react";
import { AGE_BANDS } from "@/content/paths";
import { cn } from "@/lib/utils";

interface AgePickerProps {
  /** radio group name; two pickers on the page share the state, not the name */
  name: string;
  label: string;
  tone: "dark" | "light";
  age: number | null;
  onChange: (age: number) => void;
  className?: string;
}

export const AGE_QUESTION = "Câți ani are copilul?";

/** One selected state everywhere: ink numeral on the signal yellow, plus a ring (not colour alone). Only the resting outline follows the ground. */
const CHIP = {
  dark: "border-white/80 text-white hover:border-white hover:bg-white/10 peer-checked:border-signal peer-checked:ring-signal peer-checked:ring-offset-ink peer-focus-visible:outline-white",
  light: "border-ink hover:bg-muted peer-checked:border-ink peer-checked:ring-ink peer-checked:ring-offset-white peer-focus-visible:outline-path-t",
};

/** Age chips 7 to 17, one row per age group on small screens. A radio group: arrow keys move between ages. */
export function AgePicker({ name, label, tone, age, onChange, className }: AgePickerProps) {
  const labelId = useId();
  return (
    <div className={cn("flex min-w-0 flex-col gap-3", className)}>
      <p id={labelId} className="text-[15.5px] leading-none font-semibold">
        {label}
      </p>
      <div role="radiogroup" aria-labelledby={labelId} className="grid w-fit grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:gap-x-4 sm:gap-y-2">
        {AGE_BANDS.map((band) => (
          <div key={band[0]} className="contents sm:flex sm:gap-1">
            {band.map((value) => (
              <label key={value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={name}
                  value={value}
                  checked={age === value}
                  onChange={() => onChange(value)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full border-2 pt-px font-display text-xl leading-none font-black transition-colors peer-checked:bg-signal peer-checked:ring-2 peer-checked:ring-offset-2 peer-checked:text-ink peer-checked:hover:bg-signal peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2",
                    CHIP[tone],
                  )}
                >
                  {value}
                  <span className="sr-only"> ani</span>
                </span>
              </label>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
