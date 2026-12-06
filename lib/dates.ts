// Date helpers. The restaurant works in Pakistan time, so "today" is always
// computed for Asia/Karachi (on the server, never trusting the browser clock).
export const RESTAURANT_TIME_ZONE = "Asia/Karachi";

// "YYYY-MM-DD" for today in Asia/Karachi (en-CA prints dates in that format)
export function getTodayIso(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: RESTAURANT_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

// Prisma @db.Date columns are read/written as a Date at 00:00 UTC
export function toDbDate(iso: string): Date {
  return new Date(`${iso}T00:00:00.000Z`);
}

export function fromDbDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// True when "YYYY-MM-DD" is a real calendar date (rejects 2026-02-31)
export function isRealIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
