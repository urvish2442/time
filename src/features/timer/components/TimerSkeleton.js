import { TIME_UNITS } from "../constants/timeUnits";

export const TimerSkeleton = () => (
  <div
    className="grid w-full max-w-5xl grid-cols-4 gap-2 sm:gap-4 md:gap-5"
    aria-hidden="true"
  >
    {TIME_UNITS.map((unit) => (
      <div
        key={unit.key}
        className="flex min-h-[5.75rem] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl bg-[image:var(--timer-block-fill)] px-1 py-3 sm:min-h-[8.5rem] sm:rounded-3xl sm:px-4 sm:py-6 md:min-h-[11rem]"
      >
        <span className="h-12 w-20 animate-pulse rounded-lg bg-gradient-to-r from-[var(--heading-from)]/20 via-[var(--heading-via)]/20 to-[var(--heading-to)]/20 sm:h-14 sm:w-24" />
        <span className="h-3 w-14 animate-pulse rounded-md bg-[var(--muted)]/20" />
      </div>
    ))}
  </div>
);
