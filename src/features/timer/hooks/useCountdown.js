"use client";

import { useEffect, useState } from "react";

import { TARGET_TIMESTAMP } from "../constants/targetDate";
import { TICK_INTERVAL_MS } from "../constants/timeUnits";
import { getTimeDiff } from "../utils/getTimeDiff";

export const useCountdown = (initialDiff) => {
  const [diff, setDiff] = useState(initialDiff);

  useEffect(() => {
    const tick = () => {
      setDiff(getTimeDiff(TARGET_TIMESTAMP));
    };

    tick();
    const intervalId = setInterval(tick, TICK_INTERVAL_MS);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return diff;
};
