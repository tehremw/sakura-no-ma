// Types for the reservation form and the booking summary.

// What the visitor types. Everything is a string because form inputs always give strings.
export interface ReservationFormValues {
  name: string;
  phone: string;
  email: string;
  date: string; // "YYYY-MM-DD"
  time: string; // one of TIME_SLOTS
  guests: string;
  specialRequests: string;
}

// One optional error message per field
export type ReservationErrors = Partial<Record<keyof ReservationFormValues, string>>;

// The confirmed booking shown in the summary card
export interface Booking {
  reference: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
}
