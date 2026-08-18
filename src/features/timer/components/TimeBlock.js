import { formatTimeUnit } from "../utils/formatTimeUnit";

export const TimeBlock = ({ value, label }) => {
  const displayValue = formatTimeUnit(value);

  return (
    <article className="group relative min-h-[5.75rem] min-w-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--heading-from)]/40 via-[var(--heading-via)]/25 to-[var(--heading-to)]/40 p-px shadow-[0_16px_36px_-20px_var(--timer-block-glow)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[8.5rem] sm:rounded-3xl md:min-h-[11rem]">
      <div className="relative flex h-full min-h-[5.75rem] flex-col items-center justify-center gap-1 rounded-[calc(1rem-1px)] bg-[image:var(--timer-block-fill)] px-1 py-3 sm:min-h-[8.5rem] sm:gap-3 sm:rounded-[calc(1.5rem-1px)] sm:px-4 sm:py-6 md:min-h-[11rem] md:px-6">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[var(--timer-block-sheen)] to-transparent"
          aria-hidden="true"
        />
        <span
          className="relative bg-gradient-to-r from-[var(--heading-from)] via-[var(--heading-via)] to-[var(--heading-to)] bg-clip-text font-mono text-xl font-bold tabular-nums tracking-tight text-transparent sm:text-5xl lg:text-6xl"
          aria-hidden="true"
          suppressHydrationWarning
        >
          {displayValue}
        </span>
        <span className="relative max-w-full truncate px-0.5 text-[0.5rem] font-semibold uppercase tracking-wider text-[var(--muted)] sm:text-[0.7rem] sm:tracking-[0.22em] sm:text-sm">
          {label}
        </span>
        <span className="sr-only" suppressHydrationWarning>
          {displayValue} {label}
        </span>
      </div>
    </article>
  );
};
