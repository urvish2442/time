"use client";

import { TARGET_DATE_LABEL } from "../constants/targetDate";
import { TIME_UNITS } from "../constants/timeUnits";
import { useCountdown } from "../hooks/useCountdown";
import { TimeBlock } from "./TimeBlock";
import { TimerSkeleton } from "./TimerSkeleton";

export const CountdownTimer = ({ initialDiff }) => {
  const diff = useCountdown(initialDiff);
  const heading = diff?.isPast ? "I am Back" : "Coming soon..";
  const statusLabel = diff?.isPast ? "Time since" : "Time remaining until";

  return (
    <section
      className="flex w-full max-w-5xl flex-col items-center gap-8 text-center sm:gap-10"
      aria-labelledby="timer-heading"
    >
      <div className="flex flex-col items-center gap-3">
        <h1
          id="timer-heading"
          className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl"
        >
          {diff ? heading : "Coming soon.."}
        </h1>
        <p className="max-w-md text-sm text-[var(--muted)] sm:text-base">
          {`${statusLabel} ${TARGET_DATE_LABEL}`}
        </p>
      </div>

      {diff ? (
        <div
          className="grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          role="timer"
          aria-label={`${heading}. ${statusLabel} ${TARGET_DATE_LABEL}: ${diff.days} days, ${diff.hours} hours, ${diff.minutes} minutes, ${diff.seconds} seconds`}
        >
          {TIME_UNITS.map((unit) => (
            <TimeBlock
              key={unit.key}
              value={diff[unit.key]}
              label={unit.label}
            />
          ))}
        </div>
      ) : (
        <TimerSkeleton />
      )}
    </section>
  );
};
