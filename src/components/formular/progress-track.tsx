import { cn } from "@/lib/utils";

const LINES = ["bg-path-p", "bg-path-t", "bg-path-m", "bg-path-b"];

interface ProgressTrackProps {
  /** short names of the sections the parent will actually see */
  stops: string[];
  /** index of the current stop */
  current: number;
}

/** Progress as the four lines running along a track, one stop per section. */
export function ProgressTrack({ stops, current }: ProgressTrackProps) {
  const fraction = stops.length > 1 ? current / (stops.length - 1) : 1;
  return (
    <div>
      <p className="mb-3 font-display text-lg leading-none font-extrabold tracking-[0.08em] uppercase">
        Pasul {current + 1} din {stops.length} <span className="text-muted-foreground">· {stops[current]}</span>
      </p>
      <div
        role="progressbar"
        aria-label="Progres în chestionar"
        aria-valuemin={1}
        aria-valuemax={stops.length}
        aria-valuenow={current + 1}
        aria-valuetext={`Pasul ${current + 1} din ${stops.length}: ${stops[current]}`}
        className="relative h-[22px]"
      >
        <div className="absolute inset-x-[11px] inset-y-0 flex flex-col justify-between">
          {LINES.map((line) => (
            <span key={line} className="relative block h-1 bg-border">
              <span className={cn("absolute inset-y-0 left-0 transition-[width] duration-500 ease-out", line)} style={{ width: `${fraction * 100}%` }} />
            </span>
          ))}
        </div>
        <ol aria-hidden className="absolute inset-0 flex items-center justify-between">
          {stops.map((stop, i) => (
            <li
              key={stop}
              className={cn(
                "h-[30px] w-2.5 rounded-full border-2 border-ink transition-colors duration-300",
                i <= current ? "bg-ink" : "bg-white",
                i === current && "w-3.5",
              )}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
