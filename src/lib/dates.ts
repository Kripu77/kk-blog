import { site } from "../site.config.ts";

const longDate = new Intl.DateTimeFormat(site.locale, {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const shortDate = new Intl.DateTimeFormat(site.locale, {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const DAY_IN_MS = 86_400_000;

export const formatDate = (date: Date) => longDate.format(date);

export const formatShortDate = (date: Date) => shortDate.format(date);

export const toIsoDate = (date: Date) => date.toISOString().slice(0, 10);

export const isWithinDays = (date: Date, days: number, now = new Date()) =>
  now.getTime() - date.getTime() <= days * DAY_IN_MS;
