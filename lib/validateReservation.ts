// Pure validation functions (no React). Easy to read and easy to test.

import { MAX_GUESTS } from "@/data/reservation";
import type { ReservationErrors, ReservationFormValues } from "@/types/reservation";

// Today's date as "YYYY-MM-DD" in the visitor's own timezone
export function getTodayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// Returns an object with one message per invalid field. Empty object = form is valid.
export function validateReservation(values: ReservationFormValues, today: string): ReservationErrors {
  const errors: ReservationErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  // Remove spaces, dashes, brackets and "+" then expect 10 to 15 digits
  const phoneDigits = values.phone.replace(/[\s()+-]/g, "");
  if (!/^\d{10,15}$/.test(phoneDigits)) {
    errors.phone = "Enter a valid phone number with 10 to 15 digits.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (values.date === "") {
    errors.date = "Please choose a date.";
  } else if (values.date < today) {
    // "YYYY-MM-DD" strings can be compared directly
    errors.date = "The date cannot be in the past.";
  }

  if (values.time === "") {
    errors.time = "Please choose a time slot.";
  }

  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) {
    errors.guests = `Guests must be a whole number from 1 to ${MAX_GUESTS}.`;
  }

  if (values.specialRequests.length > 200) {
    errors.specialRequests = "Special requests can be at most 200 characters.";
  }

  return errors;
}
