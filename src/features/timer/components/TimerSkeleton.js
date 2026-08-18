import { TIME_UNITS } from "../constants/timeUnits";

export const TimerSkeleton = () => (
  <div
    className="grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
    aria-hidden="true"
  >
    {TIME_UNITS.map((unit) => (
      <div
        key={unit.key}
        className="flex min-h-[7.5rem] flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-5 sm:min-h-[9.5rem]"
      >
        <span className="h-10 w-16 animate-pulse rounded-md bg-[var(--muted)]/20 sm:h-12 sm:w-20" />
        <span className="h-3 w-12 animate-pulse rounded-md bg-[var(--muted)]/15" />
      </div>
    ))}
  </div>
);
