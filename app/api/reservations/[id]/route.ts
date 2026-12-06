// /api/reservations/[id]   (login)
// GET: owner, admin or staff (someone else's -> 403)
// PATCH: { status } (owner may only cancel; admin/staff any) OR full details to reschedule (owner/admin)
// DELETE: owner or admin
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { handle, readJson } from "@/lib/api";
import { requireActor } from "@/lib/authz";
import { HttpError } from "@/lib/errors";
import { getTodayIso } from "@/lib/dates";
import { makeReservationSchema } from "@/lib/validateReservation";
import { reservationStatusSchema } from "@/lib/validation";
import { deleteReservation, getReservationFor, setReservationStatus, toReservationDto, updateReservation } from "@/lib/services/reservations";

type Ctx = { params: Promise<{ id: string }> };

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/admin/reservations");
  revalidatePath("/staff");
}

export const GET = handle(async (_request: Request, { params }: Ctx) => {
  const actor = await requireActor();
  const { id } = await params;
  return NextResponse.json(toReservationDto(await getReservationFor(actor, id)));
});

export const PATCH = handle(async (request: Request, { params }: Ctx) => {
  const actor = await requireActor();
  const { id } = await params;
  const body = (await readJson(request)) as Record<string, unknown>;
  if (body === null || typeof body !== "object") throw new HttpError(400, "Send a JSON object.");
  const saved =
    "status" in body && Object.keys(body).length === 1
      ? await setReservationStatus(actor, id, reservationStatusSchema.parse(body.status))
      : await updateReservation(actor, id, makeReservationSchema(getTodayIso()).parse(body));
  refresh();
  return NextResponse.json(toReservationDto(saved));
});

export const DELETE = handle(async (_request: Request, { params }: Ctx) => {
  const actor = await requireActor();
  const { id } = await params;
  const removed = await deleteReservation(actor, id);
  refresh();
  return NextResponse.json({ message: "Reservation deleted.", id: removed.id });
});
