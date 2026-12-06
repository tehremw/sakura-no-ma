// Reservation validation, now built on Zod. The SAME schema runs
//  - in the browser (instant feedback in ReservationForm) and
//  - on the server (the real check, in the Server Action and the API).
// The rules and the error messages are exactly the ones from Assignment 3.

import { z } from "zod";
import { MAX_GUESTS, TIME_SLOTS } from "@/data/reservation";
import { getTodayIso as karachiToday, isRealIsoDate } from "@/lib/dates";
import type { ReservationErrors, ReservationFormValues } from "@/types/reservation";

// Today's date as "YYYY-MM-DD" in the restaurant's timezone (Asia/Karachi)
export function getTodayIso(): string {
  return karachiToday();
}

// Anything (string, number, missing) becomes a string, like a form input would give
const text = z.preprocess((value) => (value == null ? "" : String(value)), z.string());

// Builds the schema for a given "today" so the "not in the past" rule is testable
export function makeReservationSchema(today: string) {
  return z.object({
    name: text
      .transform((v) => v.trim())
      .refine((v) => v.length >= 2, "Please enter your full name (at least 2 characters)."),

    // Remove spaces, dashes, brackets and "+" then expect 10 to 15 digits
    phone: text
      .transform((v) => v.trim())
      .refine(
        (v) => /^\d{10,15}$/.test(v.replace(/[\s()+-]/g, "")),
        "Enter a valid phone number with 10 to 15 digits."
      ),

    email: text
      .transform((v) => v.trim().toLowerCase())
      .refine(
        (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        "Enter a valid email address, like name@example.com."
      ),

    date: text
      .refine((v) => v !== "" && isRealIsoDate(v), "Please choose a date.")
      // "YYYY-MM-DD" strings can be compared directly
      .refine((v) => v === "" || !isRealIsoDate(v) || v >= today, "The date cannot be in the past."),

    time: text.refine((v) => (TIME_SLOTS as string[]).includes(v), "Please choose a time slot."),

    guests: text
      .transform((v) => Number(v))
      .refine(
        (n) => Number.isInteger(n) && n >= 1 && n <= MAX_GUESTS,
        `Guests must be a whole number from 1 to ${MAX_GUESTS}.`
      ),

    specialRequests: text.refine(
      (v) => v.length <= 200,
      "Special requests can be at most 200 characters."
    ),
  });
}

export type ReservationInput = z.output<ReturnType<typeof makeReservationSchema>>;

// Turns Zod issues into one message per field: { name: "...", date: "..." }
export function issuesToFieldErrors(issues: z.core.$ZodIssue[]): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fields[key]) fields[key] = issue.message; // keep the first message per field
  }
  return fields;
}

// Same signature as the Assignment 3 function: returns one message per invalid
// field. Empty object = form is valid.
export function validateReservation(values: ReservationFormValues, today: string): ReservationErrors {
  const result = makeReservationSchema(today).safeParse(values);
  if (result.success) return {};
  return issuesToFieldErrors(result.error.issues) as ReservationErrors;
}
