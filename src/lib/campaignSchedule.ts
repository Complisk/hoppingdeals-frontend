// Campaign date rules shared by the create and edit screens. The API enforces
// the same rules in utils/campaignWindowUtils.js.

import { parseDateOnlyToLocal } from "@/utils/dateOnly";

export const formatLocalDateOnly = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const combineDateAndTime = (date: Date, time: string) => {
  const [hoursText, minutesText] = String(time || "").split(":");
  const hours = Number(hoursText);
  const minutes = Number(minutesText);

  if (!String(time || "").includes(":")) return null;
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return null;

  const combined = new Date(date);
  combined.setHours(hours, minutes, 0, 0);
  return Number.isNaN(combined.getTime()) ? null : combined;
};

export const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

/** Calendar days between two dates, ignoring clock time and DST shifts. */
export const calendarDaysBetween = (start: Date, end: Date) =>
  Math.round(
    (Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) -
      Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) /
      86_400_000,
  );

export const formatCampaignLength = (start: Date, end: Date) => {
  const days = calendarDaysBetween(start, end);
  if (days <= 0) return "Same day";
  return days === 1 ? "1 day" : `${days} days`;
};

export const getBrowserTimeZone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

/** "America/Los_Angeles (PST)" */
export const getTimeZoneLabel = (date: Date = new Date()) => {
  const zone = getBrowserTimeZone();
  const short = new Intl.DateTimeFormat("en-US", { timeZoneName: "short" })
    .formatToParts(date)
    .find((part) => part.type === "timeZoneName")?.value;
  const readable = zone.replace(/_/g, " ");
  return short && short !== zone ? `${readable} (${short})` : readable;
};

export const formatDisplayDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const formatDisplayTime = (date: Date) =>
  date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

interface ScheduleInput {
  startDate: Date | null;
  startTime: string;
  endDate: Date | null;
  endTime: string;
  /** Longest campaign the plan allows */
  durationDays: number;
  /** Date the active plan runs out, if there is one */
  planEndDate?: string | null;
  checkStartNotPast?: boolean;
}

/** Returns why the schedule is not allowed, or null when it is fine or unfinished. */
export const getScheduleError = ({
  startDate,
  startTime,
  endDate,
  endTime,
  durationDays,
  planEndDate,
  checkStartNotPast = true,
}: ScheduleInput): string | null => {
  if (startDate && checkStartNotPast && calendarDaysBetween(new Date(), startDate) < 0) {
    return "The promotion start date cannot be in the past.";
  }
  if (!startDate || !endDate) return null;

  if (calendarDaysBetween(startDate, endDate) < 0) {
    return "The promotion end date must be on or after the start date.";
  }
  if (calendarDaysBetween(startDate, endDate) > durationDays) {
    return `A campaign can run for up to ${durationDays} days. Choose an earlier end date.`;
  }

  const planEnd = parseDateOnlyToLocal(planEndDate || undefined);
  if (planEnd && calendarDaysBetween(planEnd, endDate) > 0) {
    return `Your campaign plan ends on ${formatDisplayDate(planEnd)}. Choose an end date on or before then.`;
  }

  const startAt = combineDateAndTime(startDate, startTime);
  const endAt = combineDateAndTime(endDate, endTime);
  if (startAt && endAt && endAt <= startAt) {
    return "The end time must be later than the start time.";
  }
  return null;
};

/** The latest date the end-date picker should offer. */
export const getLatestEndDate = (
  startDate: Date | null,
  durationDays: number,
  planEndDate?: string | null,
) => {
  const limits = [
    startDate ? addDays(startDate, durationDays) : null,
    parseDateOnlyToLocal(planEndDate || undefined),
  ].filter(Boolean) as Date[];
  if (!limits.length) return undefined;
  return limits.reduce((earliest, date) => (date < earliest ? date : earliest));
};
