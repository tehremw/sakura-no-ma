// Client-safe part of the Server Action form state (no Prisma / Zod imports),
// so Client Components can import it. The server-only helpers are in lib/actionErrors.ts.
import type { Booking } from "@/types/reservation";

export interface FormState {
  ok: boolean;
  message?: string; // general message (success or error) shown above/below the form
  errors?: Record<string, string>; // one message per field, same style as A3
  values?: Record<string, string>; // what the user typed, so the form does not lose it
  booking?: Booking; // set after a successful reservation
}

export const idleState: FormState = { ok: false };
