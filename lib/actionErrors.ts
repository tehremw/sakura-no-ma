// Server-only helpers for Server Actions (imports Prisma and Zod).
import { ZodError } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { HttpError } from "@/lib/errors";
import { issuesToFieldErrors } from "@/lib/validateReservation";
import type { FormState } from "@/lib/actionState";

// Turns anything thrown inside an action into a safe FormState (no stack traces)
export function toFormState(error: unknown, values?: Record<string, string>): FormState {
  if (error instanceof HttpError) return { ok: false, message: error.message, errors: error.fields, values };
  if (error instanceof ZodError) {
    return { ok: false, message: "Please check the fields marked below.", errors: issuesToFieldErrors(error.issues), values };
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return { ok: false, message: "That value already exists.", values };
  }
  console.error("[action] unexpected error:", error); // details stay on the server
  return { ok: false, message: "Something went wrong on our side. Please try again.", values };
}

// FormData -> plain object of strings (files and the hidden "$ACTION" keys are skipped)
export function formToObject(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$ACTION")) out[key] = value;
  }
  return out;
}
