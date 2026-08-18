import { formatTimeUnit } from "../utils/formatTimeUnit";

export const TimeBlock = ({ value, label }) => {
  const displayValue = formatTimeUnit(value);

  return (
    <article className="group relative min-h-[8.5rem] overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--heading-from)]/40 via-[var(--heading-via)]/25 to-[var(--heading-to)]/40 p-px shadow-[0_16px_36px_-20px_var(--timer-block-glow)] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[11rem]">
      <div className="relative flex h-full min-h-[8.5rem] flex-col items-center justify-center gap-3 rounded-[calc(1.5rem-1px)] bg-[image:var(--timer-block-fill)] px-4 py-6 sm:min-h-[11rem] sm:px-6">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[var(--timer-block-sheen)] to-transparent"
          aria-hidden="true"
        />
        <span
          className="relative bg-gradient-to-r from-[var(--heading-from)] via-[var(--heading-via)] to-[var(--heading-to)] bg-clip-text font-mono text-5xl font-bold tabular-nums tracking-tight text-transparent sm:text-6xl lg:text-7xl"
          aria-hidden="true"
          suppressHydrationWarning
        >
          {displayValue}
        </span>
        <span className="relative text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)] sm:text-sm">
          {label}
        </span>
        <span className="sr-only" suppressHydrationWarning>
          {displayValue} {label}
        </span>
      </div>
    </article>
  );
};
