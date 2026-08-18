import {
  MS_PER_DAY,
  MS_PER_HOUR,
  MS_PER_MINUTE,
  MS_PER_SECOND,
} from "../constants/timeUnits";

export const getTimeDiff = (targetMs, nowMs = Date.now()) => {
  const diffMs = targetMs - nowMs;
  const isPast = diffMs <= 0;
  const absoluteMs = Math.abs(diffMs);

  return {
    days: Math.floor(absoluteMs / MS_PER_DAY),
    hours: Math.floor((absoluteMs % MS_PER_DAY) / MS_PER_HOUR),
    minutes: Math.floor((absoluteMs % MS_PER_HOUR) / MS_PER_MINUTE),
    seconds: Math.floor((absoluteMs % MS_PER_MINUTE) / MS_PER_SECOND),
    isPast,
  };
};
