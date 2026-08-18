import { formatTimeUnit } from "../utils/formatTimeUnit";

export const TimeBlock = ({ value, label }) => {
  const displayValue = formatTimeUnit(value);

  return (
    <div className="flex min-h-[7.5rem] flex-col items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-5 shadow-sm sm:min-h-[9.5rem] sm:px-6 sm:py-6">
      <span
        className="font-mono text-4xl font-semibold tabular-nums tracking-tight text-[var(--primary)] sm:text-5xl lg:text-6xl"
        aria-hidden="true"
        suppressHydrationWarning
      >
        {displayValue}
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)] sm:text-sm">
        {label}
      </span>
      <span className="sr-only" suppressHydrationWarning>
        {displayValue} {label}
      </span>
    </div>
  );
};
