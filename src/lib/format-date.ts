const DAY = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Turns "2026-10-26" into "26 October 2026". */
export function formatDate(date: string): string {
  return DAY.format(new Date(date));
}
