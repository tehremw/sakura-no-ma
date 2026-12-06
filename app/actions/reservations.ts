"use server";
// Server Actions for reservations. Each one: 1) checks the session + role on the
// server, 2) validates with Zod, 3) does the work in lib/services, 4) revalidates.
import { revalidatePath } from "next/cache";
import { requireActor } from "@/lib/authz";
import { getTodayIso } from "@/lib/dates";
import { makeReservationSchema } from "@/lib/validateReservation";
import { reservationStatusSchema } from "@/lib/validation";
import { createReservation, deleteReservation, setReservationStatus, updateReservation } from "@/lib/services/reservations";
import { formToObject, toFormState } from "@/lib/actionErrors";
import type { FormState } from "@/lib/actionState";
import { HttpError } from "@/lib/errors";

function refreshReservationPages() {
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  revalidatePath("/admin/reservations");
  revalidatePath("/staff");
}

// "Reserve my table" form
export async function createReservationAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const actor = await requireActor(); // 401 if the session ended
    const input = makeReservationSchema(getTodayIso()).parse(formToObject(formData));
    const saved = await createReservation(actor, input);
    refreshReservationPages();
    return {
      ok: true,
      booking: {
        reference: saved.reference,
        name: saved.name,
        date: input.date,
        time: saved.timeSlot,
        guests: saved.guests,
        specialRequests: saved.specialRequests,
      },
    };
  } catch (error) {
    return toFormState(error);
  }
}

// Edit / reschedule form on /dashboard/reservations/[id]
export async function updateReservationAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = formToObject(formData);
  try {
    const actor = await requireActor();
    if (!raw.id) throw new HttpError(400, "Missing reservation id.");
    const input = makeReservationSchema(getTodayIso()).parse(raw);
    await updateReservation(actor, raw.id, input);
    refreshReservationPages();
    revalidatePath(`/dashboard/reservations/${raw.id}`);
    return { ok: true, message: "Your reservation has been updated.", values: raw };
  } catch (error) {
    return toFormState(error, raw);
  }
}

// "Cancel" button (owner, or admin/staff)
export async function cancelReservationAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const actor = await requireActor();
    const id = String(formData.get("id") ?? "");
    await setReservationStatus(actor, id, "CANCELLED");
    refreshReservationPages();
    return { ok: true, message: "Reservation cancelled." };
  } catch (error) {
    return toFormState(error);
  }
}

// Status dropdown for admin and staff
export async function setReservationStatusAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const actor = await requireActor("ADMIN", "STAFF");
    const id = String(formData.get("id") ?? "");
    const status = reservationStatusSchema.parse(formData.get("status"));
    await setReservationStatus(actor, id, status);
    refreshReservationPages();
    return { ok: true, message: "Status updated." };
  } catch (error) {
    return toFormState(error);
  }
}

// Delete a reservation record (owner or admin)
export async function deleteReservationAction(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const actor = await requireActor();
    await deleteReservation(actor, String(formData.get("id") ?? ""));
    refreshReservationPages();
    return { ok: true, message: "Reservation deleted." };
  } catch (error) {
    return toFormState(error);
  }
}
