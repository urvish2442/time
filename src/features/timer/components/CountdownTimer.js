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
      className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10 text-center sm:gap-12"
      aria-labelledby="timer-heading"
    >
      <div className="flex flex-col items-center gap-4">
        <h1
          id="timer-heading"
          className="bg-gradient-to-r from-[var(--heading-from)] via-[var(--heading-via)] to-[var(--heading-to)] bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl"
        >
          {diff ? heading : "Coming soon.."}
        </h1>
        <span
          className="h-1 w-24 rounded-full bg-gradient-to-r from-[var(--heading-from)] via-[var(--heading-via)] to-[var(--heading-to)]"
          aria-hidden="true"
        />
      </div>

      {diff ? (
        <div
          className="grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5"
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
