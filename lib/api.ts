// Helpers shared by all Route Handlers: one error shape, Prisma error mapping.
// Every error body is { "error": "message" } (plus "fields" only on 400).
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { Prisma } from "@/generated/prisma/client";
import { HttpError } from "@/lib/errors";
import { issuesToFieldErrors } from "@/lib/validateReservation";

export function jsonError(status: number, message: string, fields?: Record<string, string>) {
  return NextResponse.json(fields ? { error: message, fields } : { error: message }, { status });
}

// Wraps a handler: converts thrown errors into the right status code.
//  HttpError   -> its own status (401, 403, 404, 409 ...)
//  ZodError    -> 400 with per-field messages
//  Prisma P2002 (unique) -> 409, P2025 (not found) -> 404, P2003 (foreign key) -> 409
//  anything else -> 500 with a generic message (details only go to the server log)
export function handle<Args extends unknown[]>(fn: (...args: Args) => Promise<Response>) {
  return async (...args: Args): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (error) {
      return errorToResponse(error);
    }
  };
}

export function errorToResponse(error: unknown): Response {
  if (error instanceof HttpError) return jsonError(error.status, error.message, error.status === 400 ? error.fields : undefined);
  if (error instanceof ZodError) return jsonError(400, "Please check the highlighted fields.", issuesToFieldErrors(error.issues));
  if (error instanceof SyntaxError) return jsonError(400, "The request body is not valid JSON.");
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") return jsonError(409, "That value already exists.");
    if (error.code === "P2025") return jsonError(404, "Record not found.");
    if (error.code === "P2003") return jsonError(409, "This record is still in use by other records.");
  }
  console.error("[api] unexpected error:", error); // full detail stays on the server
  return jsonError(500, "Something went wrong on our side. Please try again.");
}

// Reads the JSON body; an empty or broken body becomes a 400
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "The request body is not valid JSON.");
  }
}

// Parse with a Zod schema and throw ZodError (-> 400) when invalid
export function parse<T>(schema: { parse: (input: unknown) => T }, input: unknown): T {
  return schema.parse(input);
}
