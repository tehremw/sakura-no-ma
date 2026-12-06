import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ReservationCard from "@/components/ReservationCard";
import EditReservationForm from "@/components/EditReservationForm";
import ConfirmActionForm from "@/components/ConfirmActionForm";
import ButtonLink from "@/components/ButtonLink";
import { cancelReservationAction } from "@/app/actions/reservations";
import { requirePageActor } from "@/lib/authz";
import { HttpError } from "@/lib/errors";
import { getReservationFor, toReservationDto } from "@/lib/services/reservations";
import { getTodayIso } from "@/lib/dates";

export const metadata: Metadata = { title: "Edit reservation" };

export default async function EditReservationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // params is a Promise in Next 16
  const actor = await requirePageActor(`/dashboard/reservations/${id}`);

  // OWNERSHIP CHECK: someone else's reservation (403) or a made-up id (404) both
  // show the normal not-found page, so changing the id in the URL reveals nothing.
  let reservation;
  try {
    const row = await getReservationFor(actor, id);
    if (row.user.id !== actor.id) notFound(); // even admins edit through /admin, not here
    reservation = toReservationDto(row);
  } catch (error) {
    if (error instanceof HttpError) notFound();
    throw error;
  }

  const editable = (reservation.status === "PENDING" || reservation.status === "CONFIRMED") && reservation.date >= getTodayIso();

  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="予約の変更 · Your reservation" title="Edit reservation" subtitle="Change the date, time or party size, or cancel your booking." />
      <div className="mx-auto max-w-3xl space-y-8 px-5 py-10 sm:px-10 sm:py-16">
        <ReservationCard reservation={reservation} />
        {editable ? (
          <>
            <EditReservationForm reservation={reservation} />
            <ConfirmActionForm action={cancelReservationAction} fields={{ id: reservation.id }} label="Cancel this reservation" confirmLabel="Yes, cancel it" />
          </>
        ) : (
          <p className="rounded-3xl border border-[#F3D5DC] bg-white p-6 text-sm text-[#7A5C66]">This reservation can no longer be changed.</p>
        )}
        <ButtonLink href="/dashboard" variant="outline">Back to my dashboard</ButtonLink>
      </div>
    </div>
  );
}
