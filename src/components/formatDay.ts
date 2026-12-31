const DAY = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "long",
  timeZone: "America/Toronto",
});

export function formatDay(date: Date): string {
  return DAY.format(date);
}
