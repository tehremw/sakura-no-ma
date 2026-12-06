// GET  /api/reservations  (login)  users: own only | admin/staff: all   ?status=&date=&page=&limit=
// POST /api/reservations  (login)  body: name, phone, email, date, time, guests, specialRequests
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { getTodayIso } from "@/lib/dates";
import { makeReservationSchema } from "@/lib/validateReservation";
import { reservationStatusSchema } from "@/lib/validation";
import { createReservation, listReservations, toReservationDto } from "@/lib/services/reservations";

const listQuery = z.object({
  status: reservationStatusSchema.optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must look like 2026-12-31").optional(),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const GET = handle(async (request: Request) => {
  const actor = await requireActor(); // 401 without a session
  const query = listQuery.parse(Object.fromEntries(new URL(request.url).searchParams));
  return NextResponse.json(await listReservations(actor, query));
});

export const POST = handle(async (request: Request) => {
  const actor = await requireActor();
  const input = makeReservationSchema(getTodayIso()).parse(await readJson(request));
  const saved = await createReservation(actor, input); // 409 when no table is free
  revalidatePath("/dashboard");
  revalidatePath("/admin/reservations");
  return NextResponse.json(toReservationDto(saved), { status: 201 });
});
